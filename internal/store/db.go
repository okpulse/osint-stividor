package store

import (
	"context"
	"database/sql"
	"encoding/json"
	"fmt"
	"image"
	_ "image/gif"
	_ "image/jpeg"
	_ "image/png"
	"io"
	"mime"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
	"time"

	_ "modernc.org/sqlite"
)

var urlRe = regexp.MustCompile(`https?://[^\s<>"]+`)
var excessiveNewlinesRe = regexp.MustCompile(`(?:\n[\t \x{00A0}\f\v]*){3,}`)

type DB struct {
	sql    *sql.DB
	root   string
	layout LayoutResolver
}

type LayoutResolver interface {
	ResolveCategoryPath(category string) string
	ProjectRoot() string
}

type ProjectLayout struct {
	RootDir   string
	DocsDir   string
	ImagesDir string
	VideosDir string
	OtherDir  string
}

func (p ProjectLayout) ResolveCategoryPath(category string) string {
	switch category {
	case "images":
		return p.ImagesDir
	case "videos":
		return p.VideosDir
	case "documents":
		return p.DocsDir
	default:
		return p.OtherDir
	}
}

func (p ProjectLayout) ProjectRoot() string { return p.RootDir }

func Open(ctx context.Context, dbPath string, layout ProjectLayout) (*DB, error) {
	db, err := sql.Open("sqlite", dbPath)
	if err != nil {
		return nil, err
	}
	db.SetMaxOpenConns(1)
	db.SetMaxIdleConns(1)
	if err := migrate(ctx, db); err != nil {
		_ = db.Close()
		return nil, err
	}
	return &DB{sql: db, root: layout.RootDir, layout: layout}, nil
}

func migrate(ctx context.Context, db *sql.DB) error {
	stmts := []string{
		`PRAGMA journal_mode=WAL;`,
		`PRAGMA busy_timeout=15000;`,
		`CREATE TABLE IF NOT EXISTS entries (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			created_at TEXT NOT NULL,
			text TEXT NOT NULL DEFAULT '',
			notes TEXT NOT NULL DEFAULT '',
			deleted_at TEXT NULL,
			is_favorite INTEGER NOT NULL DEFAULT 0
		);`,
		`CREATE TABLE IF NOT EXISTS links (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			entry_id INTEGER NOT NULL,
			url TEXT NOT NULL,
			is_deleted INTEGER NOT NULL DEFAULT 0,
			FOREIGN KEY(entry_id) REFERENCES entries(id)
		);`,
		`CREATE TABLE IF NOT EXISTS attachments (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			entry_id INTEGER NOT NULL,
			original_name TEXT NOT NULL,
			stored_rel TEXT NOT NULL,
			category TEXT NOT NULL,
			mime_type TEXT NOT NULL,
			size_bytes INTEGER NOT NULL DEFAULT 0,
			metadata_json TEXT NOT NULL DEFAULT '',
			FOREIGN KEY(entry_id) REFERENCES entries(id)
		);`,
		`CREATE TABLE IF NOT EXISTS tags (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			name TEXT NOT NULL,
			description TEXT NOT NULL DEFAULT '',
			color TEXT NOT NULL DEFAULT '',
			icon TEXT NOT NULL DEFAULT '',
			created_at TEXT NOT NULL,
			updated_at TEXT NOT NULL
		);`,
		`CREATE UNIQUE INDEX IF NOT EXISTS idx_tags_name ON tags(name);`,
		`CREATE TABLE IF NOT EXISTS entry_tags (
			entry_id INTEGER NOT NULL,
			tag_id INTEGER NOT NULL,
			assigned_at TEXT NOT NULL,
			PRIMARY KEY(entry_id, tag_id),
			FOREIGN KEY(entry_id) REFERENCES entries(id) ON DELETE CASCADE,
			FOREIGN KEY(tag_id) REFERENCES tags(id) ON DELETE CASCADE
		);`,
		`CREATE TABLE IF NOT EXISTS tasks (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			entry_id INTEGER NULL,
			text TEXT NOT NULL DEFAULT '',
			is_done INTEGER NOT NULL DEFAULT 0,
			is_important INTEGER NOT NULL DEFAULT 0,
			position INTEGER NOT NULL DEFAULT 0,
			created_at TEXT NOT NULL,
			updated_at TEXT NOT NULL,
			FOREIGN KEY(entry_id) REFERENCES entries(id) ON DELETE CASCADE
		);`,
		`CREATE INDEX IF NOT EXISTS idx_tasks_entry_position ON tasks(entry_id, position, id);`,
		`CREATE TABLE IF NOT EXISTS entry_relations (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			source_entry_id INTEGER NOT NULL,
			target_entry_id INTEGER NOT NULL,
			created_at TEXT NOT NULL,
			FOREIGN KEY(source_entry_id) REFERENCES entries(id) ON DELETE CASCADE,
			FOREIGN KEY(target_entry_id) REFERENCES entries(id) ON DELETE CASCADE,
			UNIQUE(source_entry_id, target_entry_id)
		);`,
		`CREATE INDEX IF NOT EXISTS idx_entry_relations_source ON entry_relations(source_entry_id, target_entry_id);`,
		`CREATE INDEX IF NOT EXISTS idx_entry_relations_target ON entry_relations(target_entry_id);`,
		`CREATE TABLE IF NOT EXISTS entry_graph_meta (
			entry_id INTEGER PRIMARY KEY,
			title TEXT NOT NULL DEFAULT '',
			pos_x REAL NOT NULL DEFAULT 0,
			pos_y REAL NOT NULL DEFAULT 0,
			updated_at TEXT NOT NULL,
			FOREIGN KEY(entry_id) REFERENCES entries(id) ON DELETE CASCADE
		);`,
		`CREATE TABLE IF NOT EXISTS profiles (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			entry_id INTEGER NULL,
			profile_type TEXT NOT NULL,
			is_important INTEGER NOT NULL DEFAULT 0,
			created_at TEXT NOT NULL,
			updated_at TEXT NOT NULL,
			FOREIGN KEY(entry_id) REFERENCES entries(id) ON DELETE CASCADE,
			UNIQUE(entry_id, profile_type)
		);`,
		`CREATE TABLE IF NOT EXISTS profile_fields (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			profile_id INTEGER NOT NULL,
			field_key TEXT NOT NULL,
			label TEXT NOT NULL,
			value TEXT NOT NULL DEFAULT '',
			is_custom INTEGER NOT NULL DEFAULT 0,
			position INTEGER NOT NULL DEFAULT 0,
			FOREIGN KEY(profile_id) REFERENCES profiles(id) ON DELETE CASCADE,
			UNIQUE(profile_id, field_key)
		);`,
		`CREATE INDEX IF NOT EXISTS idx_profiles_entry_type ON profiles(entry_id, profile_type);`,
		`CREATE INDEX IF NOT EXISTS idx_profile_fields_profile ON profile_fields(profile_id, is_custom, position, id);`,
	}
	for _, stmt := range stmts {
		if _, err := db.ExecContext(ctx, stmt); err != nil {
			return err
		}
	}
	if err := ensureColumn(ctx, db, "entries", "is_favorite", "ALTER TABLE entries ADD COLUMN is_favorite INTEGER NOT NULL DEFAULT 0"); err != nil {
		return err
	}
	if err := ensureColumn(ctx, db, "profiles", "is_important", "ALTER TABLE profiles ADD COLUMN is_important INTEGER NOT NULL DEFAULT 0"); err != nil {
		return err
	}
	return nil
}

func ensureColumn(ctx context.Context, db *sql.DB, table, column, alterSQL string) error {
	rows, err := db.QueryContext(ctx, fmt.Sprintf("PRAGMA table_info(%s)", table))
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var cid int
		var name, ctype string
		var notnull, pk int
		var dflt sql.NullString
		if err := rows.Scan(&cid, &name, &ctype, &notnull, &dflt, &pk); err != nil {
			return err
		}
		if name == column {
			return nil
		}
	}
	if _, err := db.ExecContext(ctx, alterSQL); err != nil {
		return err
	}
	return nil
}

func (db *DB) Close() error { return db.sql.Close() }

func normalizeStoredText(text string) string {
	clean := text
	clean = strings.ReplaceAll(clean, "\r\n", "\n")
	clean = strings.ReplaceAll(clean, "\r", "\n")
	clean = strings.ReplaceAll(clean, " ", " ")
	clean = excessiveNewlinesRe.ReplaceAllString(clean, "\n\n")
	clean = strings.TrimSpace(clean)
	return clean
}

func (db *DB) CreateEntry(ctx context.Context, text string, files []UploadedFile, extraLinks []string) (Entry, error) {
	tx, err := db.sql.BeginTx(ctx, nil)
	if err != nil {
		return Entry{}, err
	}
	defer tx.Rollback()

	now := time.Now().UTC()
	result, err := tx.ExecContext(ctx, `INSERT INTO entries(created_at, text, notes, deleted_at) VALUES(?, '', '', NULL)`, now.Format(time.RFC3339))
	if err != nil {
		return Entry{}, err
	}
	entryID, err := result.LastInsertId()
	if err != nil {
		return Entry{}, err
	}
	cleanText := normalizeStoredText(text)
	if _, err := tx.ExecContext(ctx, `UPDATE entries SET text = ? WHERE id = ?`, cleanText, entryID); err != nil {
		return Entry{}, err
	}
	linksToStore := []string{}
	if len(extraLinks) > 0 {
		linksToStore = mergeLinks(extraLinks, nil)
	} else {
		linksToStore = mergeLinks(extractLinks(cleanText), nil)
	}
	for _, link := range linksToStore {
		if _, err := tx.ExecContext(ctx, `INSERT INTO links(entry_id, url, is_deleted) VALUES(?, ?, 0)`, entryID, link); err != nil {
			return Entry{}, err
		}
	}
	for _, file := range files {
		att, err := db.persistUploadedFile(ctx, tx, entryID, file)
		if err != nil {
			return Entry{}, err
		}
		_ = att
	}
	if err := tx.Commit(); err != nil {
		return Entry{}, err
	}
	return db.GetEntry(ctx, entryID)
}

func (db *DB) GetEntry(ctx context.Context, entryID int64) (Entry, error) {
	entries, err := db.listEntries(ctx, false, entryID)
	if err != nil {
		return Entry{}, err
	}
	if len(entries) == 0 {
		return Entry{}, sql.ErrNoRows
	}
	return entries[0], nil
}

func (db *DB) ListEntries(ctx context.Context) ([]Entry, error) {
	return db.listEntries(ctx, false, 0)
}

func (db *DB) ListTrash(ctx context.Context) ([]Entry, error) {
	return db.listEntries(ctx, true, 0)
}

func (db *DB) listEntries(ctx context.Context, trashOnly bool, byID int64) ([]Entry, error) {
	query := `SELECT id, created_at, text, notes, deleted_at, is_favorite FROM entries WHERE 1=1`
	args := []any{}
	if trashOnly {
		query += ` AND deleted_at IS NOT NULL`
	} else {
		query += ` AND deleted_at IS NULL`
	}
	if byID > 0 {
		query += ` AND id = ?`
		args = append(args, byID)
	}
	query += ` ORDER BY id DESC`
	rows, err := db.sql.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	entries := []Entry{}
	ids := []int64{}
	for rows.Next() {
		var e Entry
		var createdAt string
		var deleted sql.NullString
		var favorite int
		if err := rows.Scan(&e.ID, &createdAt, &e.Text, &e.Notes, &deleted, &favorite); err != nil {
			return nil, err
		}
		e.CreatedAt, _ = time.Parse(time.RFC3339, createdAt)
		if deleted.Valid {
			t, _ := time.Parse(time.RFC3339, deleted.String)
			e.DeletedAt = &t
		}
		e.IsFavorite = favorite != 0
		entries = append(entries, e)
		ids = append(ids, e.ID)
	}
	if len(entries) == 0 {
		return entries, nil
	}
	linkMap, err := db.loadLinks(ctx, ids)
	if err != nil {
		return nil, err
	}
	fileMap, err := db.loadAttachments(ctx, ids)
	if err != nil {
		return nil, err
	}
	tagMap, err := db.loadTagsByEntry(ctx, ids)
	if err != nil {
		return nil, err
	}
	for i := range entries {
		entries[i].Links = linkMap[entries[i].ID]
		entries[i].Files = fileMap[entries[i].ID]
		entries[i].Tags = tagMap[entries[i].ID]
	}
	return entries, nil
}

func (db *DB) loadLinks(ctx context.Context, entryIDs []int64) (map[int64][]Link, error) {
	query, args := inQuery(`SELECT id, entry_id, url, is_deleted FROM links WHERE entry_id IN (%s) ORDER BY id ASC`, entryIDs)
	rows, err := db.sql.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	result := map[int64][]Link{}
	for rows.Next() {
		var l Link
		var deleted int
		if err := rows.Scan(&l.ID, &l.EntryID, &l.URL, &deleted); err != nil {
			return nil, err
		}
		l.IsDeleted = deleted == 1
		if !l.IsDeleted {
			result[l.EntryID] = append(result[l.EntryID], l)
		}
	}
	return result, nil
}

func (db *DB) loadAttachments(ctx context.Context, entryIDs []int64) (map[int64][]Attachment, error) {
	query, args := inQuery(`SELECT id, entry_id, original_name, stored_rel, category, mime_type, size_bytes, metadata_json FROM attachments WHERE entry_id IN (%s) ORDER BY id ASC`, entryIDs)
	rows, err := db.sql.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	result := map[int64][]Attachment{}
	for rows.Next() {
		var a Attachment
		if err := rows.Scan(&a.ID, &a.EntryID, &a.OriginalName, &a.StoredRel, &a.Category, &a.MimeType, &a.SizeBytes, &a.MetadataJSON); err != nil {
			return nil, err
		}
		result[a.EntryID] = append(result[a.EntryID], a)
	}
	return result, nil
}

func inQuery(format string, ids []int64) (string, []any) {
	parts := make([]string, 0, len(ids))
	args := make([]any, 0, len(ids))
	for _, id := range ids {
		parts = append(parts, "?")
		args = append(args, id)
	}
	return fmt.Sprintf(format, strings.Join(parts, ",")), args
}

func (db *DB) UpdateNotes(ctx context.Context, entryID int64, notes string) error {
	_, err := db.sql.ExecContext(ctx, `UPDATE entries SET notes = ? WHERE id = ?`, strings.TrimSpace(notes), entryID)
	return err
}

func (db *DB) SetFavorite(ctx context.Context, entryID int64, favorite bool) error {
	value := 0
	if favorite {
		value = 1
	}
	_, err := db.sql.ExecContext(ctx, `UPDATE entries SET is_favorite = ? WHERE id = ?`, value, entryID)
	return err
}

func (db *DB) UpdateText(ctx context.Context, entryID int64, text string) error {
	clean := normalizeStoredText(text)
	tx, err := db.sql.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if _, err := tx.ExecContext(ctx, `UPDATE entries SET text = ? WHERE id = ?`, clean, entryID); err != nil {
		return err
	}
	if _, err := tx.ExecContext(ctx, `DELETE FROM links WHERE entry_id = ?`, entryID); err != nil {
		return err
	}
	for _, link := range extractLinks(clean) {
		if _, err := tx.ExecContext(ctx, `INSERT INTO links(entry_id, url, is_deleted) VALUES(?, ?, 0)`, entryID, link); err != nil {
			return err
		}
	}
	return tx.Commit()
}

func (db *DB) DeleteLink(ctx context.Context, linkID int64) error {
	_, err := db.sql.ExecContext(ctx, `UPDATE links SET is_deleted = 1 WHERE id = ?`, linkID)
	return err
}

func (db *DB) MoveToTrash(ctx context.Context, entryID int64) error {
	_, err := db.sql.ExecContext(ctx, `UPDATE entries SET deleted_at = ? WHERE id = ? AND deleted_at IS NULL`, time.Now().UTC().Format(time.RFC3339), entryID)
	return err
}

func (db *DB) RestoreFromTrash(ctx context.Context, entryID int64) error {
	_, err := db.sql.ExecContext(ctx, `UPDATE entries SET deleted_at = NULL WHERE id = ?`, entryID)
	return err
}

func (db *DB) EmptyTrash(ctx context.Context) error {
	rows, err := db.sql.QueryContext(ctx, `SELECT id FROM entries WHERE deleted_at IS NOT NULL`)
	if err != nil {
		return err
	}
	defer rows.Close()
	var ids []int64
	for rows.Next() {
		var id int64
		if err := rows.Scan(&id); err != nil {
			return err
		}
		ids = append(ids, id)
	}
	for _, id := range ids {
		if err := db.Purge(ctx, id); err != nil {
			return err
		}
	}
	return nil
}

func (db *DB) Purge(ctx context.Context, entryID int64) error {
	files, err := db.getAttachmentsByEntry(ctx, entryID)
	if err != nil {
		return err
	}
	for _, file := range files {
		_ = os.Remove(filepath.Join(db.layout.ProjectRoot(), file.StoredRel))
	}
	tx, err := db.sql.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	for _, stmt := range []string{
		`DELETE FROM attachments WHERE entry_id = ?`,
		`DELETE FROM links WHERE entry_id = ?`,
		`DELETE FROM entry_tags WHERE entry_id = ?`,
		`DELETE FROM tasks WHERE entry_id = ?`,
		`DELETE FROM entries WHERE id = ?`,
	} {
		if _, err := tx.ExecContext(ctx, stmt, entryID); err != nil {
			return err
		}
	}
	return tx.Commit()
}

func (db *DB) getAttachmentsByEntry(ctx context.Context, entryID int64) ([]Attachment, error) {
	rows, err := db.sql.QueryContext(ctx, `SELECT id, entry_id, original_name, stored_rel, category, mime_type, size_bytes, metadata_json FROM attachments WHERE entry_id = ?`, entryID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var files []Attachment
	for rows.Next() {
		var a Attachment
		if err := rows.Scan(&a.ID, &a.EntryID, &a.OriginalName, &a.StoredRel, &a.Category, &a.MimeType, &a.SizeBytes, &a.MetadataJSON); err != nil {
			return nil, err
		}
		files = append(files, a)
	}
	return files, nil
}

func (db *DB) GetAttachment(ctx context.Context, attachmentID int64) (Attachment, string, error) {
	var a Attachment
	err := db.sql.QueryRowContext(ctx, `SELECT id, entry_id, original_name, stored_rel, category, mime_type, size_bytes, metadata_json FROM attachments WHERE id = ?`, attachmentID).
		Scan(&a.ID, &a.EntryID, &a.OriginalName, &a.StoredRel, &a.Category, &a.MimeType, &a.SizeBytes, &a.MetadataJSON)
	if err != nil {
		return Attachment{}, "", err
	}
	return a, filepath.Join(db.layout.ProjectRoot(), a.StoredRel), nil
}

func (db *DB) CreateEditedImageEntryFromAttachment(ctx context.Context, attachmentID int64, file UploadedFile) (Entry, error) {
	att, _, err := db.GetAttachment(ctx, attachmentID)
	if err != nil {
		return Entry{}, err
	}
	entry, err := db.GetEntry(ctx, att.EntryID)
	if err != nil {
		return Entry{}, err
	}
	tx, err := db.sql.BeginTx(ctx, nil)
	if err != nil {
		return Entry{}, err
	}
	defer tx.Rollback()
	now := time.Now().UTC()
	res, err := tx.ExecContext(ctx, `INSERT INTO entries(created_at, text, notes, deleted_at) VALUES(?, ?, ?, NULL)`, now.Format(time.RFC3339), entry.Text, entry.Notes)
	if err != nil {
		return Entry{}, err
	}
	newEntryID, err := res.LastInsertId()
	if err != nil {
		return Entry{}, err
	}
	for _, link := range entry.Links {
		if _, err := tx.ExecContext(ctx, `INSERT INTO links(entry_id, url, is_deleted) VALUES(?, ?, 0)`, newEntryID, link.URL); err != nil {
			return Entry{}, err
		}
	}
	if _, err := db.persistUploadedFile(ctx, tx, newEntryID, file); err != nil {
		return Entry{}, err
	}
	if err := tx.Commit(); err != nil {
		return Entry{}, err
	}
	return db.GetEntry(ctx, newEntryID)
}

func (db *DB) CreateVideoFrameEntryFromAttachment(ctx context.Context, attachmentID int64, file UploadedFile, note string) (Entry, error) {
	att, _, err := db.GetAttachment(ctx, attachmentID)
	if err != nil {
		return Entry{}, err
	}
	entry, err := db.GetEntry(ctx, att.EntryID)
	if err != nil {
		return Entry{}, err
	}
	tx, err := db.sql.BeginTx(ctx, nil)
	if err != nil {
		return Entry{}, err
	}
	defer tx.Rollback()
	now := time.Now().UTC()
	newNotes := strings.TrimSpace(note)
	if newNotes == "" {
		newNotes = entry.Notes
	}
	res, err := tx.ExecContext(ctx, `INSERT INTO entries(created_at, text, notes, deleted_at, is_favorite) VALUES(?, ?, ?, NULL, 0)`, now.Format(time.RFC3339), entry.Text, newNotes)
	if err != nil {
		return Entry{}, err
	}
	newEntryID, err := res.LastInsertId()
	if err != nil {
		return Entry{}, err
	}
	for _, link := range entry.Links {
		if _, err := tx.ExecContext(ctx, `INSERT INTO links(entry_id, url, is_deleted) VALUES(?, ?, 0)`, newEntryID, link.URL); err != nil {
			return Entry{}, err
		}
	}
	if _, err := db.persistUploadedFile(ctx, tx, newEntryID, file); err != nil {
		return Entry{}, err
	}
	if err := tx.Commit(); err != nil {
		return Entry{}, err
	}
	return db.GetEntry(ctx, newEntryID)
}

func (db *DB) ReplaceAttachmentImage(ctx context.Context, attachmentID int64, file UploadedFile) (Attachment, error) {
	_, oldPath, err := db.GetAttachment(ctx, attachmentID)
	if err != nil {
		return Attachment{}, err
	}
	category, mimeType := categorizeFile(file.Name, file.Header.Get("Content-Type"))
	targetDir := db.layout.ResolveCategoryPath(category)
	safeName := uniqueFileName(targetDir, file.Name)
	absPath := filepath.Join(targetDir, safeName)
	out, err := os.Create(absPath)
	if err != nil {
		return Attachment{}, err
	}
	defer out.Close()
	size, err := io.Copy(out, file.Reader)
	if err != nil {
		return Attachment{}, err
	}
	metaJSON, err := extractMetadata(absPath, mimeType, category, size)
	if err != nil {
		metaJSON = `{"warning":"metadata extraction failed"}`
	}
	storedRel, err := filepath.Rel(db.layout.ProjectRoot(), absPath)
	if err != nil {
		return Attachment{}, err
	}
	_, err = db.sql.ExecContext(ctx, `UPDATE attachments SET original_name = ?, stored_rel = ?, category = ?, mime_type = ?, size_bytes = ?, metadata_json = ? WHERE id = ?`, file.Name, filepath.ToSlash(storedRel), category, mimeType, size, metaJSON, attachmentID)
	if err != nil {
		_ = os.Remove(absPath)
		return Attachment{}, err
	}
	if oldPath != absPath {
		_ = os.Remove(oldPath)
	}
	updated, _, err := db.GetAttachment(ctx, attachmentID)
	return updated, err
}

type UploadedFile struct {
	Name   string
	Reader io.Reader
	Size   int64
	Header http.Header
}

func (db *DB) persistUploadedFile(ctx context.Context, tx *sql.Tx, entryID int64, file UploadedFile) (Attachment, error) {
	_ = ctx
	category, mimeType := categorizeFile(file.Name, file.Header.Get("Content-Type"))
	targetDir := db.layout.ResolveCategoryPath(category)
	safeName := uniqueFileName(targetDir, file.Name)
	absPath := filepath.Join(targetDir, safeName)
	out, err := os.Create(absPath)
	if err != nil {
		return Attachment{}, err
	}
	defer out.Close()
	size, err := io.Copy(out, file.Reader)
	if err != nil {
		return Attachment{}, err
	}
	metaJSON, err := extractMetadata(absPath, mimeType, category, size)
	if err != nil {
		metaJSON = `{"warning":"metadata extraction failed"}`
	}
	storedRel, err := filepath.Rel(db.layout.ProjectRoot(), absPath)
	if err != nil {
		return Attachment{}, err
	}
	res, err := tx.Exec(`INSERT INTO attachments(entry_id, original_name, stored_rel, category, mime_type, size_bytes, metadata_json) VALUES(?, ?, ?, ?, ?, ?, ?)`, entryID, file.Name, filepath.ToSlash(storedRel), category, mimeType, size, metaJSON)
	if err != nil {
		return Attachment{}, err
	}
	attID, _ := res.LastInsertId()
	return Attachment{ID: attID, EntryID: entryID, OriginalName: file.Name, StoredRel: filepath.ToSlash(storedRel), Category: category, MimeType: mimeType, SizeBytes: size, MetadataJSON: metaJSON}, nil
}

func categorizeFile(name, contentType string) (string, string) {
	ext := strings.ToLower(filepath.Ext(name))
	if contentType == "" {
		contentType = mime.TypeByExtension(ext)
	}
	docExt := map[string]bool{".pdf": true, ".doc": true, ".docx": true, ".xls": true, ".xlsx": true, ".ppt": true, ".pptx": true, ".txt": true, ".rtf": true, ".csv": true}
	videoExt := map[string]bool{".mp4": true, ".mov": true, ".avi": true, ".mkv": true, ".webm": true, ".m4v": true}
	imageExt := map[string]bool{".jpg": true, ".jpeg": true, ".png": true, ".gif": true, ".webp": true, ".bmp": true}
	switch {
	case strings.HasPrefix(contentType, "image/") || imageExt[ext]:
		return "images", defaultMIME(contentType, "application/octet-stream")
	case strings.HasPrefix(contentType, "video/") || videoExt[ext]:
		return "videos", defaultMIME(contentType, "application/octet-stream")
	case docExt[ext]:
		return "documents", defaultMIME(contentType, "application/octet-stream")
	default:
		return "other", defaultMIME(contentType, "application/octet-stream")
	}
}

func defaultMIME(contentType, fallback string) string {
	if contentType != "" {
		return contentType
	}
	return fallback
}

func uniqueFileName(dir, original string) string {
	original = filepath.Base(original)
	name := strings.TrimSuffix(original, filepath.Ext(original))
	ext := filepath.Ext(original)
	candidate := original
	for i := 1; ; i++ {
		if _, err := os.Stat(filepath.Join(dir, candidate)); os.IsNotExist(err) {
			return candidate
		}
		candidate = fmt.Sprintf("%s_%d%s", name, i, ext)
	}
}

func mergeLinks(primary []string, extra []string) []string {
	unique := map[string]struct{}{}
	for _, link := range primary {
		value := strings.TrimSpace(link)
		if value == "" {
			continue
		}
		unique[value] = struct{}{}
	}
	for _, link := range extra {
		value := strings.TrimSpace(link)
		if value == "" {
			continue
		}
		unique[value] = struct{}{}
	}
	links := make([]string, 0, len(unique))
	for link := range unique {
		links = append(links, link)
	}
	sort.Strings(links)
	return links
}

func extractLinks(text string) []string {
	found := urlRe.FindAllString(text, -1)
	unique := map[string]struct{}{}
	for _, item := range found {
		clean := strings.TrimRight(item, ".,;)")
		if clean != "" {
			unique[clean] = struct{}{}
		}
	}
	links := make([]string, 0, len(unique))
	for link := range unique {
		links = append(links, link)
	}
	sort.Strings(links)
	return links
}

func extractMetadata(absPath, mimeType, category string, size int64) (string, error) {
	meta := map[string]any{
		"mime_type":  mimeType,
		"size_bytes": size,
	}
	if category == "images" {
		f, err := os.Open(absPath)
		if err == nil {
			defer f.Close()
			cfg, _, err := image.DecodeConfig(f)
			if err == nil {
				meta["width"] = cfg.Width
				meta["height"] = cfg.Height
			}
		}
	}
	data, err := json.Marshal(meta)
	if err != nil {
		return "", err
	}
	return string(data), nil
}

func (db *DB) ListTags(ctx context.Context) ([]Tag, error) {
	rows, err := db.sql.QueryContext(ctx, `SELECT id, name, description, color, icon, created_at, updated_at FROM tags ORDER BY id ASC`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var result []Tag
	for rows.Next() {
		var t Tag
		if err := rows.Scan(&t.ID, &t.Name, &t.Description, &t.Color, &t.Icon, &t.CreatedAt, &t.UpdatedAt); err != nil {
			return nil, err
		}
		result = append(result, t)
	}
	return result, rows.Err()
}

func (db *DB) CreateTag(ctx context.Context, name, description, color, icon string) (Tag, error) {
	name = strings.TrimSpace(name)
	if name == "" {
		return Tag{}, fmt.Errorf("tag name is required")
	}
	now := time.Now().UTC().Format(time.RFC3339)
	res, err := db.sql.ExecContext(ctx, `INSERT INTO tags(name, description, color, icon, created_at, updated_at) VALUES(?, ?, ?, ?, ?, ?)`, name, strings.TrimSpace(description), strings.TrimSpace(color), strings.TrimSpace(icon), now, now)
	if err != nil {
		return Tag{}, err
	}
	id, err := res.LastInsertId()
	if err != nil {
		return Tag{}, err
	}
	return db.GetTag(ctx, id)
}

func (db *DB) GetTag(ctx context.Context, tagID int64) (Tag, error) {
	var t Tag
	err := db.sql.QueryRowContext(ctx, `SELECT id, name, description, color, icon, created_at, updated_at FROM tags WHERE id = ?`, tagID).Scan(&t.ID, &t.Name, &t.Description, &t.Color, &t.Icon, &t.CreatedAt, &t.UpdatedAt)
	return t, err
}

func (db *DB) UpdateTag(ctx context.Context, tagID int64, name, description, color, icon string) error {
	name = strings.TrimSpace(name)
	if name == "" {
		return fmt.Errorf("tag name is required")
	}
	_, err := db.sql.ExecContext(ctx, `UPDATE tags SET name = ?, description = ?, color = ?, icon = ?, updated_at = ? WHERE id = ?`, name, strings.TrimSpace(description), strings.TrimSpace(color), strings.TrimSpace(icon), time.Now().UTC().Format(time.RFC3339), tagID)
	return err
}

func (db *DB) DeleteTag(ctx context.Context, tagID int64) error {
	_, err := db.sql.ExecContext(ctx, `DELETE FROM tags WHERE id = ?`, tagID)
	return err
}

func (db *DB) SetEntryTags(ctx context.Context, entryID int64, tagIDs []int64) error {
	tx, err := db.sql.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if _, err := tx.ExecContext(ctx, `DELETE FROM entry_tags WHERE entry_id = ?`, entryID); err != nil {
		return err
	}
	now := time.Now().UTC().Format(time.RFC3339)
	for _, tagID := range tagIDs {
		if _, err := tx.ExecContext(ctx, `INSERT INTO entry_tags(entry_id, tag_id, assigned_at) VALUES(?, ?, ?)`, entryID, tagID, now); err != nil {
			return err
		}
	}
	return tx.Commit()
}

func (db *DB) loadTagsByEntry(ctx context.Context, entryIDs []int64) (map[int64][]Tag, error) {
	result := map[int64][]Tag{}
	if len(entryIDs) == 0 {
		return result, nil
	}
	query, args := inQuery(`SELECT et.entry_id, t.id, t.name, t.description, t.color, t.icon, t.created_at, t.updated_at FROM entry_tags et JOIN tags t ON t.id = et.tag_id WHERE et.entry_id IN (%s) ORDER BY et.assigned_at ASC, t.id ASC`, entryIDs)
	rows, err := db.sql.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	for rows.Next() {
		var entryID int64
		var t Tag
		if err := rows.Scan(&entryID, &t.ID, &t.Name, &t.Description, &t.Color, &t.Icon, &t.CreatedAt, &t.UpdatedAt); err != nil {
			return nil, err
		}
		result[entryID] = append(result[entryID], t)
	}
	return result, rows.Err()
}
