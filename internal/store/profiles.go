package store

import (
	"context"
	"database/sql"
	"fmt"
	"strings"
	"time"
)

type Profile struct {
	ID           int64          `json:"id"`
	EntryID      *int64         `json:"entry_id,omitempty"`
	Type         string         `json:"type"`
	IsImportant  bool           `json:"is_important"`
	CreatedAt    string         `json:"created_at"`
	UpdatedAt    string         `json:"updated_at"`
	Fields       []ProfileField `json:"fields"`
	HasData      bool           `json:"has_data"`
	IsStandalone bool           `json:"is_standalone"`
}

type ProfileField struct {
	ID        int64  `json:"id"`
	ProfileID int64  `json:"profile_id"`
	FieldKey  string `json:"field_key"`
	Label     string `json:"label"`
	Value     string `json:"value"`
	IsCustom  bool   `json:"is_custom"`
	Position  int    `json:"position"`
}

func (db *DB) ListProfiles(ctx context.Context) ([]Profile, error) {
	rows, err := db.sql.QueryContext(ctx, `SELECT id, entry_id, profile_type, is_important, created_at, updated_at FROM profiles ORDER BY CASE WHEN entry_id IS NULL THEN 1 ELSE 0 END ASC, entry_id ASC, profile_type ASC, id ASC`)
	if err != nil {
		return nil, err
	}
	var out []Profile
	for rows.Next() {
		var p Profile
		var eid sql.NullInt64
		var important int
		if err := rows.Scan(&p.ID, &eid, &p.Type, &important, &p.CreatedAt, &p.UpdatedAt); err != nil {
			_ = rows.Close()
			return nil, err
		}
		if eid.Valid {
			v := eid.Int64
			p.EntryID = &v
		}
		p.IsImportant = important != 0
		out = append(out, p)
	}
	if err := rows.Err(); err != nil {
		_ = rows.Close()
		return nil, err
	}
	if err := rows.Close(); err != nil {
		return nil, err
	}
	for i := range out {
		fields, err := db.listProfileFields(ctx, out[i].ID)
		if err != nil {
			return nil, err
		}
		out[i].Fields = fields
		out[i].HasData = profileHasData(fields)
	}
	return out, nil
}

func (db *DB) GetOrCreateEntryProfile(ctx context.Context, entryID int64, profileType string) (Profile, error) {
	profileType = normalizeProfileType(profileType)
	if profileType == "" {
		return Profile{}, fmt.Errorf("invalid profile type")
	}
	row := db.sql.QueryRowContext(ctx, `SELECT id, entry_id, profile_type, is_important, created_at, updated_at FROM profiles WHERE entry_id = ? AND profile_type = ? LIMIT 1`, entryID, profileType)
	var p Profile
	var eid sql.NullInt64
	var important int
	if err := row.Scan(&p.ID, &eid, &p.Type, &important, &p.CreatedAt, &p.UpdatedAt); err != nil {
		if err != sql.ErrNoRows {
			return Profile{}, err
		}
		now := time.Now().UTC().Format(time.RFC3339)
		res, err := db.sql.ExecContext(ctx, `INSERT INTO profiles(entry_id, profile_type, created_at, updated_at) VALUES(?, ?, ?, ?)`, entryID, profileType, now, now)
		if err != nil {
			return Profile{}, err
		}
		id, err := res.LastInsertId()
		if err != nil {
			return Profile{}, err
		}
		p = Profile{ID: id, EntryID: &entryID, Type: profileType, CreatedAt: now, UpdatedAt: now, IsImportant: false}
	}
	if eid.Valid {
		v := eid.Int64
		p.EntryID = &v
	}
	p.IsImportant = important != 0
	fields, err := db.listProfileFields(ctx, p.ID)
	if err != nil {
		return Profile{}, err
	}
	p.Fields = fields
	p.HasData = profileHasData(fields)
	return p, nil
}

func (db *DB) CreateStandaloneProfile(ctx context.Context, profileType string) (Profile, error) {
	profileType = normalizeProfileType(profileType)
	if profileType == "" {
		return Profile{}, fmt.Errorf("invalid profile type")
	}
	now := time.Now().UTC().Format(time.RFC3339)
	res, err := db.sql.ExecContext(ctx, `INSERT INTO profiles(entry_id, profile_type, created_at, updated_at) VALUES(NULL, ?, ?, ?)`, profileType, now, now)
	if err != nil {
		return Profile{}, err
	}
	id, err := res.LastInsertId()
	if err != nil {
		return Profile{}, err
	}
	return db.getProfileByID(ctx, id)
}

func (db *DB) UpdateProfileField(ctx context.Context, profileID int64, fieldKey, label, value string, isCustom bool, position int) (Profile, error) {
	prof, err := db.getProfileByID(ctx, profileID)
	if err != nil {
		return Profile{}, err
	}
	fieldKey = strings.TrimSpace(fieldKey)
	label = strings.TrimSpace(label)
	if fieldKey == "" {
		fieldKey = slugProfileField(label)
	}
	if label == "" {
		label = fieldKey
	}
	clean := strings.TrimSpace(value)
	now := time.Now().UTC().Format(time.RFC3339)
	var existingID int64
	scanErr := db.sql.QueryRowContext(ctx, `SELECT id FROM profile_fields WHERE profile_id = ? AND field_key = ? LIMIT 1`, prof.ID, fieldKey).Scan(&existingID)
	switch {
	case scanErr == nil:
		if clean == "" {
			if _, err := db.sql.ExecContext(ctx, `DELETE FROM profile_fields WHERE id = ?`, existingID); err != nil {
				return Profile{}, err
			}
		} else {
			_, err = db.sql.ExecContext(ctx, `UPDATE profile_fields SET label = ?, value = ?, is_custom = ?, position = ? WHERE id = ?`, label, clean, boolToInt(isCustom), position, existingID)
			if err != nil {
				return Profile{}, err
			}
		}
	case scanErr == sql.ErrNoRows:
		if clean != "" {
			if position <= 0 {
				position, err = db.nextProfileFieldPosition(ctx, prof.ID)
				if err != nil {
					return Profile{}, err
				}
			}
			_, err = db.sql.ExecContext(ctx, `INSERT INTO profile_fields(profile_id, field_key, label, value, is_custom, position) VALUES(?, ?, ?, ?, ?, ?)`, prof.ID, fieldKey, label, clean, boolToInt(isCustom), position)
			if err != nil {
				return Profile{}, err
			}
		}
	default:
		return Profile{}, scanErr
	}
	_, _ = db.sql.ExecContext(ctx, `UPDATE profiles SET updated_at = ? WHERE id = ?`, now, prof.ID)
	return db.getProfileByID(ctx, prof.ID)
}

func (db *DB) AddProfileCustomField(ctx context.Context, profileID int64, label string) (ProfileField, error) {
	prof, err := db.getProfileByID(ctx, profileID)
	if err != nil {
		return ProfileField{}, err
	}
	cleanLabel := strings.TrimSpace(label)
	if cleanLabel == "" {
		return ProfileField{}, fmt.Errorf("label required")
	}
	pos, err := db.nextProfileFieldPosition(ctx, prof.ID)
	if err != nil {
		return ProfileField{}, err
	}
	keyBase := slugProfileField(cleanLabel)
	key := keyBase
	if key == "" {
		key = fmt.Sprintf("custom_%d", time.Now().UnixNano())
	}
	i := 2
	for {
		var exists int
		if err := db.sql.QueryRowContext(ctx, `SELECT COUNT(1) FROM profile_fields WHERE profile_id = ? AND field_key = ?`, prof.ID, key).Scan(&exists); err != nil {
			return ProfileField{}, err
		}
		if exists == 0 {
			break
		}
		key = fmt.Sprintf("%s_%d", keyBase, i)
		i++
	}
	res, err := db.sql.ExecContext(ctx, `INSERT INTO profile_fields(profile_id, field_key, label, value, is_custom, position) VALUES(?, ?, ?, '', 1, ?)`, prof.ID, key, cleanLabel, pos)
	if err != nil {
		return ProfileField{}, err
	}
	id, err := res.LastInsertId()
	if err != nil {
		return ProfileField{}, err
	}
	_, _ = db.sql.ExecContext(ctx, `UPDATE profiles SET updated_at = ? WHERE id = ?`, time.Now().UTC().Format(time.RFC3339), prof.ID)
	return db.getProfileFieldByID(ctx, id)
}

func (db *DB) DeleteProfile(ctx context.Context, profileID int64) error {
	_, err := db.sql.ExecContext(ctx, `DELETE FROM profiles WHERE id = ?`, profileID)
	return err
}

func (db *DB) GetEntryProfiles(ctx context.Context, entryID int64) ([]Profile, error) {
	person, err := db.GetOrCreateEntryProfile(ctx, entryID, "person")
	if err != nil {
		return nil, err
	}
	company, err := db.GetOrCreateEntryProfile(ctx, entryID, "company")
	if err != nil {
		return nil, err
	}
	return []Profile{person, company}, nil
}

func (db *DB) UpdateEntryProfileField(ctx context.Context, entryID int64, profileType, fieldKey, label, value string, isCustom bool, position int) (Profile, error) {
	prof, err := db.GetOrCreateEntryProfile(ctx, entryID, profileType)
	if err != nil {
		return Profile{}, err
	}
	return db.UpdateProfileField(ctx, prof.ID, fieldKey, label, value, isCustom, position)
}

func (db *DB) AddEntryProfileCustomField(ctx context.Context, entryID int64, profileType, label string) (ProfileField, error) {
	prof, err := db.GetOrCreateEntryProfile(ctx, entryID, profileType)
	if err != nil {
		return ProfileField{}, err
	}
	return db.AddProfileCustomField(ctx, prof.ID, label)
}

func (db *DB) RenameProfileField(ctx context.Context, fieldID int64, label string) (ProfileField, error) {
	clean := strings.TrimSpace(label)
	if clean == "" {
		return ProfileField{}, fmt.Errorf("label required")
	}
	if _, err := db.sql.ExecContext(ctx, `UPDATE profile_fields SET label = ? WHERE id = ? AND is_custom = 1`, clean, fieldID); err != nil {
		return ProfileField{}, err
	}
	return db.getProfileFieldByID(ctx, fieldID)
}

func (db *DB) DeleteProfileField(ctx context.Context, fieldID int64) error {
	row := db.sql.QueryRowContext(ctx, `SELECT profile_id FROM profile_fields WHERE id = ?`, fieldID)
	var profileID int64
	if err := row.Scan(&profileID); err != nil {
		return err
	}
	if _, err := db.sql.ExecContext(ctx, `DELETE FROM profile_fields WHERE id = ? AND is_custom = 1`, fieldID); err != nil {
		return err
	}
	_, _ = db.sql.ExecContext(ctx, `UPDATE profiles SET updated_at = ? WHERE id = ?`, time.Now().UTC().Format(time.RFC3339), profileID)
	return nil
}

func (db *DB) SetProfileImportant(ctx context.Context, profileID int64, important bool) (Profile, error) {
	_, err := db.sql.ExecContext(ctx, `UPDATE profiles SET is_important = ?, updated_at = ? WHERE id = ?`, boolToInt(important), time.Now().UTC().Format(time.RFC3339), profileID)
	if err != nil {
		return Profile{}, err
	}
	return db.getProfileByID(ctx, profileID)
}

func (db *DB) getProfileByID(ctx context.Context, profileID int64) (Profile, error) {
	row := db.sql.QueryRowContext(ctx, `SELECT id, entry_id, profile_type, is_important, created_at, updated_at FROM profiles WHERE id = ?`, profileID)
	var p Profile
	var eid sql.NullInt64
	var important int
	if err := row.Scan(&p.ID, &eid, &p.Type, &important, &p.CreatedAt, &p.UpdatedAt); err != nil {
		return Profile{}, err
	}
	if eid.Valid {
		v := eid.Int64
		p.EntryID = &v
	}
	p.IsImportant = important != 0
	fields, err := db.listProfileFields(ctx, p.ID)
	if err != nil {
		return Profile{}, err
	}
	p.Fields = fields
	p.HasData = profileHasData(fields)
	return p, nil
}

func (db *DB) listProfileFields(ctx context.Context, profileID int64) ([]ProfileField, error) {
	rows, err := db.sql.QueryContext(ctx, `SELECT id, profile_id, field_key, label, value, is_custom, position FROM profile_fields WHERE profile_id = ? ORDER BY is_custom ASC, position ASC, id ASC`, profileID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	out := []ProfileField{}
	for rows.Next() {
		var f ProfileField
		var isCustom int
		if err := rows.Scan(&f.ID, &f.ProfileID, &f.FieldKey, &f.Label, &f.Value, &isCustom, &f.Position); err != nil {
			return nil, err
		}
		f.IsCustom = isCustom != 0
		out = append(out, f)
	}
	return out, rows.Err()
}

func (db *DB) getProfileFieldByID(ctx context.Context, fieldID int64) (ProfileField, error) {
	row := db.sql.QueryRowContext(ctx, `SELECT id, profile_id, field_key, label, value, is_custom, position FROM profile_fields WHERE id = ?`, fieldID)
	var f ProfileField
	var isCustom int
	if err := row.Scan(&f.ID, &f.ProfileID, &f.FieldKey, &f.Label, &f.Value, &isCustom, &f.Position); err != nil {
		return ProfileField{}, err
	}
	f.IsCustom = isCustom != 0
	return f, nil
}

func (db *DB) nextProfileFieldPosition(ctx context.Context, profileID int64) (int, error) {
	var max int
	if err := db.sql.QueryRowContext(ctx, `SELECT COALESCE(MAX(position), 0) FROM profile_fields WHERE profile_id = ?`, profileID).Scan(&max); err != nil {
		return 0, err
	}
	return max + 1, nil
}

func normalizeProfileType(v string) string {
	switch strings.TrimSpace(strings.ToLower(v)) {
	case "person", "company":
		return strings.TrimSpace(strings.ToLower(v))
	default:
		return ""
	}
}

func slugProfileField(v string) string {
	v = strings.ToLower(strings.TrimSpace(v))
	repl := strings.NewReplacer(" ", "_", "-", "_", ".", "_", ",", "_", "/", "_", "\\", "_")
	v = repl.Replace(v)
	b := strings.Builder{}
	prevUnderscore := false
	for _, r := range v {
		if (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '_' {
			if r == '_' {
				if prevUnderscore {
					continue
				}
				prevUnderscore = true
			} else {
				prevUnderscore = false
			}
			b.WriteRune(r)
		}
	}
	return strings.Trim(b.String(), "_")
}

func profileHasData(fields []ProfileField) bool {
	for _, field := range fields {
		if strings.TrimSpace(field.Value) != "" {
			return true
		}
	}
	return false
}

func boolToInt(v bool) int {
	if v {
		return 1
	}
	return 0
}
