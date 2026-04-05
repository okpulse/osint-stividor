package app

import (
	"context"
	"embed"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"mime/multipart"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"time"

	"github.com/okpulse/osint-stividor/internal/config"
	"github.com/okpulse/osint-stividor/internal/project"
	"github.com/okpulse/osint-stividor/internal/store"
)

//go:embed static/*
var staticFS embed.FS

type Server struct {
	recent      *config.Store
	settings    *config.SettingsStore
	current     *CurrentProject
	defaultRoot string
	mux         *http.ServeMux
}

type CurrentProject struct {
	Info  store.ProjectInfo
	Store *store.DB
}

func New(defaultRoot string) (*Server, error) {
	recent, err := config.NewStore()
	if err != nil {
		return nil, err
	}
	settings, err := config.NewSettingsStore()
	if err != nil {
		return nil, err
	}
	if err := os.MkdirAll(defaultRoot, 0o755); err != nil {
		return nil, err
	}
	s := &Server{recent: recent, settings: settings, defaultRoot: defaultRoot, mux: http.NewServeMux()}
	s.routes()
	return s, nil
}

func (s *Server) Handler() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		defer func() {
			if rec := recover(); rec != nil {
				writeError(w, fmt.Errorf("internal server error"), http.StatusInternalServerError)
			}
		}()
		s.mux.ServeHTTP(w, r)
	})
}

func (s *Server) routes() {
	s.mux.HandleFunc("/static/", s.handleStatic)
	s.mux.HandleFunc("/", s.handleIndex)
	s.mux.HandleFunc("/api/projects/recent", s.handleRecentProjects)
	s.mux.HandleFunc("/api/settings", s.handleSettings)
	s.mux.HandleFunc("/api/projects/create", s.handleCreateProject)
	s.mux.HandleFunc("/api/projects/open", s.handleOpenProject)
	s.mux.HandleFunc("/api/system/select-directory", s.handleSelectDirectory)
	s.mux.HandleFunc("/api/projects/remove", s.handleRemoveRecent)
	s.mux.HandleFunc("/api/projects/delete", s.handleDeleteProject)
	s.mux.HandleFunc("/api/project/current", s.handleCurrentProject)
	s.mux.HandleFunc("/api/project/open-folder", s.handleOpenFolder)
	s.mux.HandleFunc("/api/project/entries", s.handleEntries)
	s.mux.HandleFunc("/api/project/tags", s.handleTags)
	s.mux.HandleFunc("/api/project/trash", s.handleTrash)
	s.mux.HandleFunc("/api/project/tasks", s.handleTasks)
	s.mux.HandleFunc("/api/project/relations", s.handleRelations)
	s.mux.HandleFunc("/api/project/graph/meta", s.handleGraphMeta)
	s.mux.HandleFunc("/api/project/profiles", s.handleProfiles)
	s.mux.HandleFunc("/api/project/profile/", s.handleProfileAction)
	s.mux.HandleFunc("/api/project/profile-record/", s.handleProfileRecordAction)
	s.mux.HandleFunc("/api/project/profile-field/", s.handleProfileFieldAction)
	s.mux.HandleFunc("/api/project/task/", s.handleTaskAction)
	s.mux.HandleFunc("/api/project/entry/", s.handleEntryAction)
	s.mux.HandleFunc("/api/project/attachment/", s.handleAttachmentAction)
}

func (s *Server) handleStatic(w http.ResponseWriter, r *http.Request) {
	if !strings.HasPrefix(r.URL.Path, "/static/") {
		http.NotFound(w, r)
		return
	}
	w.Header().Set("Cache-Control", "no-store, no-cache, must-revalidate")
	w.Header().Set("Pragma", "no-cache")
	http.StripPrefix("/", http.FileServer(http.FS(staticFS))).ServeHTTP(w, r)
}

func (s *Server) handleIndex(w http.ResponseWriter, r *http.Request) {
	if r.URL.Path != "/" {
		http.NotFound(w, r)
		return
	}
	data, err := staticFS.ReadFile("static/index.html")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store, no-cache, must-revalidate")
	w.Header().Set("Pragma", "no-cache")
	_, _ = w.Write(data)
}

func (s *Server) handleSettings(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		cfg, err := s.settings.Load()
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, cfg)
	case http.MethodPost:
		var req struct {
			Language string `json:"language"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		lang := strings.TrimSpace(req.Language)
		switch lang {
		case "ru", "uk", "en":
		default:
			lang = "ru"
		}
		if err := s.settings.Save(config.UISettings{Language: lang}); err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, map[string]any{"ok": true, "language": lang})
	default:
		writeMethodNotAllowed(w)
	}
}

func (s *Server) handleRecentProjects(w http.ResponseWriter, r *http.Request) {
	reg, err := s.recent.Load()
	if err != nil {
		writeError(w, err, http.StatusInternalServerError)
		return
	}
	writeJSON(w, reg.Recent)
}

func (s *Server) handleCreateProject(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeMethodNotAllowed(w)
		return
	}
	var req struct {
		Name       string `json:"name"`
		ParentPath string `json:"parent_path"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeError(w, err, http.StatusBadRequest)
		return
	}
	if strings.TrimSpace(req.Name) == "" {
		writeError(w, fmt.Errorf("project name is required"), http.StatusBadRequest)
		return
	}
	parent := strings.TrimSpace(req.ParentPath)
	if parent == "" {
		parent = s.defaultRoot
	}
	rootDir := filepath.Join(parent, sanitizeName(req.Name))
	if err := s.openProject(rootDir, req.Name); err != nil {
		writeError(w, err, http.StatusInternalServerError)
		return
	}
	writeJSON(w, map[string]any{"ok": true})
}

func (s *Server) handleOpenProject(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeMethodNotAllowed(w)
		return
	}
	var req struct {
		Path string `json:"path"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeError(w, err, http.StatusBadRequest)
		return
	}
	root := strings.TrimSpace(req.Path)
	if root == "" {
		writeError(w, fmt.Errorf("project path is required"), http.StatusBadRequest)
		return
	}
	name := filepath.Base(root)
	if err := s.openExistingProject(root, name); err != nil {
		writeError(w, err, http.StatusInternalServerError)
		return
	}
	writeJSON(w, map[string]any{"ok": true})
}

func (s *Server) handleSelectDirectory(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeMethodNotAllowed(w)
		return
	}
	var req struct {
		Title string `json:"title"`
	}
	_ = json.NewDecoder(r.Body).Decode(&req)
	path, err := selectDirectory(strings.TrimSpace(req.Title))
	if err != nil {
		msg := strings.ToLower(strings.TrimSpace(err.Error()))
		if strings.Contains(msg, "отмен") || strings.Contains(msg, "cancel") {
			writeJSON(w, map[string]any{"path": "", "cancelled": true})
			return
		}
		writeJSON(w, map[string]any{"path": "", "cancelled": false, "error": err.Error()})
		return
	}
	writeJSON(w, map[string]any{"path": path, "cancelled": false})
}

func (s *Server) openExistingProject(root, name string) error {
	layout, err := project.Exists(root)
	if err != nil {
		return err
	}
	if s.current != nil && s.current.Store != nil {
		_ = s.current.Store.Close()
	}
	db, err := store.Open(context.Background(), layout.DBPath, store.ProjectLayout{
		RootDir: layout.RootDir, DocsDir: layout.DocsDir, ImagesDir: layout.ImagesDir, VideosDir: layout.VideosDir, OtherDir: layout.OtherDir,
	})
	if err != nil {
		return err
	}
	s.current = &CurrentProject{Info: store.ProjectInfo{Name: name, Path: layout.RootDir}, Store: db}
	return s.recent.Upsert(name, layout.RootDir)
}

func (s *Server) openProject(root, name string) error {
	layout, err := project.Ensure(root)
	if err != nil {
		return err
	}
	if s.current != nil && s.current.Store != nil {
		_ = s.current.Store.Close()
	}
	db, err := store.Open(context.Background(), layout.DBPath, store.ProjectLayout{
		RootDir: layout.RootDir, DocsDir: layout.DocsDir, ImagesDir: layout.ImagesDir, VideosDir: layout.VideosDir, OtherDir: layout.OtherDir,
	})
	if err != nil {
		return err
	}
	s.current = &CurrentProject{Info: store.ProjectInfo{Name: name, Path: layout.RootDir}, Store: db}
	return s.recent.Upsert(name, layout.RootDir)
}

func (s *Server) handleRemoveRecent(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeMethodNotAllowed(w)
		return
	}
	var req struct {
		Path string `json:"path"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeError(w, err, http.StatusBadRequest)
		return
	}
	if err := s.recent.Remove(req.Path); err != nil {
		writeError(w, err, http.StatusInternalServerError)
		return
	}
	writeJSON(w, map[string]any{"ok": true})
}

func (s *Server) handleDeleteProject(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeMethodNotAllowed(w)
		return
	}
	var req struct {
		Path string `json:"path"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeError(w, err, http.StatusBadRequest)
		return
	}
	projectPath := strings.TrimSpace(req.Path)
	if projectPath == "" {
		writeError(w, fmt.Errorf("project path is required"), http.StatusBadRequest)
		return
	}
	if s.current != nil && filepath.Clean(s.current.Info.Path) == filepath.Clean(projectPath) {
		if s.current.Store != nil {
			_ = s.current.Store.Close()
		}
		s.current = nil
	}
	if err := os.RemoveAll(projectPath); err != nil {
		writeError(w, err, http.StatusInternalServerError)
		return
	}
	if err := s.recent.Remove(projectPath); err != nil {
		writeError(w, err, http.StatusInternalServerError)
		return
	}
	writeJSON(w, map[string]any{"ok": true})
}
func (s *Server) handleCurrentProject(w http.ResponseWriter, r *http.Request) {
	if s.current == nil {
		writeJSON(w, map[string]any{"current": nil})
		return
	}
	writeJSON(w, map[string]any{"current": s.current.Info})
}

func (s *Server) handleOpenFolder(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	if err := openInFileManager(project.Info.Path); err != nil {
		writeError(w, err, http.StatusInternalServerError)
		return
	}
	writeJSON(w, map[string]any{"ok": true})
}

func (s *Server) handleEntries(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	switch r.Method {
	case http.MethodGet:
		entries, err := project.Store.ListEntries(r.Context())
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, entries)
	case http.MethodPost:
		if err := r.ParseMultipartForm(256 << 20); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		text := r.FormValue("text")
		var hiddenLinks []string
		if raw := r.FormValue("hidden_links"); raw != "" {
			_ = json.Unmarshal([]byte(raw), &hiddenLinks)
		}
		var files []store.UploadedFile
		if mf := r.MultipartForm; mf != nil {
			for _, header := range mf.File["files"] {
				file, err := header.Open()
				if err != nil {
					writeError(w, err, http.StatusBadRequest)
					return
				}
				defer file.Close()
				files = append(files, store.UploadedFile{Name: header.Filename, Reader: file, Size: header.Size, Header: http.Header(header.Header)})
			}
		}
		entry, err := project.Store.CreateEntry(r.Context(), text, files, hiddenLinks)
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, entry)
	default:
		writeMethodNotAllowed(w)
	}
}

func (s *Server) handleTags(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	switch r.Method {
	case http.MethodGet:
		tags, err := project.Store.ListTags(r.Context())
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, tags)
	case http.MethodPost:
		var req struct {
			Name        string `json:"name"`
			Description string `json:"description"`
			Color       string `json:"color"`
			Icon        string `json:"icon"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		tag, err := project.Store.CreateTag(r.Context(), req.Name, req.Description, req.Color, req.Icon)
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, tag)
	default:
		writeMethodNotAllowed(w)
	}
}

func (s *Server) handleTasks(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	switch r.Method {
	case http.MethodGet:
		tasks, err := project.Store.ListTasks(r.Context())
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, tasks)
	case http.MethodPost:
		var req struct {
			Text string `json:"text"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		task, err := project.Store.CreateTask(r.Context(), nil, req.Text)
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, task)
	case http.MethodDelete:
		if err := project.Store.DeleteAllProjectTasks(r.Context()); err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, map[string]any{"ok": true})
	default:
		writeMethodNotAllowed(w)
	}
}

func (s *Server) handleRelations(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	switch r.Method {
	case http.MethodGet:
		relations, err := project.Store.ListRelations(r.Context())
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, relations)
	default:
		writeMethodNotAllowed(w)
	}
}

func (s *Server) handleGraphMeta(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	switch r.Method {
	case http.MethodGet:
		items, err := project.Store.ListGraphNodeMeta(r.Context())
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, items)
	default:
		writeMethodNotAllowed(w)
	}
}

func (s *Server) handleProfiles(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	switch r.Method {
	case http.MethodGet:
		items, err := project.Store.ListProfiles(r.Context())
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, items)
	case http.MethodPost:
		var req struct {
			Type string `json:"type"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		item, err := project.Store.CreateStandaloneProfile(r.Context(), req.Type)
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, item)
	default:
		writeMethodNotAllowed(w)
	}
}

func (s *Server) handleProfileAction(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	path := strings.TrimPrefix(r.URL.Path, "/api/project/profile/")
	parts := strings.Split(strings.Trim(path, "/"), "/")
	if len(parts) < 3 {
		http.NotFound(w, r)
		return
	}
	entryID, err := strconv.ParseInt(parts[0], 10, 64)
	if err != nil {
		writeError(w, err, http.StatusBadRequest)
		return
	}
	profileType := parts[1]
	action := parts[2]
	switch action {
	case "fields":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		var req struct {
			FieldKey string `json:"field_key"`
			Label    string `json:"label"`
			Value    string `json:"value"`
			IsCustom bool   `json:"is_custom"`
			Position int    `json:"position"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		item, err := project.Store.UpdateEntryProfileField(r.Context(), entryID, profileType, req.FieldKey, req.Label, req.Value, req.IsCustom, req.Position)
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, item)
		return
	case "custom":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		var req struct {
			Label string `json:"label"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		field, err := project.Store.AddEntryProfileCustomField(r.Context(), entryID, profileType, req.Label)
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, field)
		return
	default:
		http.NotFound(w, r)
		return
	}
}

func (s *Server) handleProfileRecordAction(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	path := strings.TrimPrefix(r.URL.Path, "/api/project/profile-record/")
	parts := strings.Split(strings.Trim(path, "/"), "/")
	if len(parts) < 2 {
		http.NotFound(w, r)
		return
	}
	profileID, err := strconv.ParseInt(parts[0], 10, 64)
	if err != nil {
		writeError(w, err, http.StatusBadRequest)
		return
	}
	action := parts[1]
	switch action {
	case "fields":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		var req struct {
			FieldKey string `json:"field_key"`
			Label    string `json:"label"`
			Value    string `json:"value"`
			IsCustom bool   `json:"is_custom"`
			Position int    `json:"position"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		item, err := project.Store.UpdateProfileField(r.Context(), profileID, req.FieldKey, req.Label, req.Value, req.IsCustom, req.Position)
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, item)
		return
	case "custom":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		var req struct {
			Label string `json:"label"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		field, err := project.Store.AddProfileCustomField(r.Context(), profileID, req.Label)
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, field)
		return
	case "important":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		var req struct {
			Important bool `json:"important"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		item, err := project.Store.SetProfileImportant(r.Context(), profileID, req.Important)
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, item)
		return
	case "delete":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		if err := project.Store.DeleteProfile(r.Context(), profileID); err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, map[string]any{"ok": true})
		return
	default:
		http.NotFound(w, r)
		return
	}
}

func (s *Server) handleProfileFieldAction(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	path := strings.TrimPrefix(r.URL.Path, "/api/project/profile-field/")
	parts := strings.Split(strings.Trim(path, "/"), "/")
	if len(parts) < 2 {
		http.NotFound(w, r)
		return
	}
	fieldID, err := strconv.ParseInt(parts[0], 10, 64)
	if err != nil {
		writeError(w, err, http.StatusBadRequest)
		return
	}
	action := parts[1]
	switch action {
	case "rename":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		var req struct {
			Label string `json:"label"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		field, err := project.Store.RenameProfileField(r.Context(), fieldID, req.Label)
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, field)
		return
	case "delete":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		if err := project.Store.DeleteProfileField(r.Context(), fieldID); err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, map[string]any{"ok": true})
		return
	default:
		http.NotFound(w, r)
		return
	}
}

func (s *Server) handleTaskAction(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	path := strings.TrimPrefix(r.URL.Path, "/api/project/task/")
	parts := strings.Split(strings.Trim(path, "/"), "/")
	if len(parts) < 2 {
		http.NotFound(w, r)
		return
	}
	taskID, err := strconv.ParseInt(parts[0], 10, 64)
	if err != nil {
		writeError(w, err, http.StatusBadRequest)
		return
	}
	action := parts[1]
	switch action {
	case "text":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		var req struct {
			Text string `json:"text"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		err = project.Store.UpdateTaskText(r.Context(), taskID, req.Text)
	case "done":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		var req struct {
			Done bool `json:"done"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		err = project.Store.SetTaskDone(r.Context(), taskID, req.Done)
	case "important":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		var req struct {
			Important bool `json:"important"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		err = project.Store.SetTaskImportant(r.Context(), taskID, req.Important)
	case "delete":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		err = project.Store.DeleteTask(r.Context(), taskID)
	default:
		http.NotFound(w, r)
		return
	}
	if err != nil {
		writeError(w, err, http.StatusInternalServerError)
		return
	}
	writeJSON(w, map[string]any{"ok": true})
}

func (s *Server) handleTrash(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	switch r.Method {
	case http.MethodGet:
		entries, err := project.Store.ListTrash(r.Context())
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, entries)
	case http.MethodPost:
		if err := project.Store.EmptyTrash(r.Context()); err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, map[string]any{"ok": true})
	default:
		writeMethodNotAllowed(w)
	}
}

func (s *Server) handleEntryAction(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	path := strings.TrimPrefix(r.URL.Path, "/api/project/entry/")
	parts := strings.Split(strings.Trim(path, "/"), "/")
	if len(parts) < 2 {
		http.NotFound(w, r)
		return
	}
	entryID, err := strconv.ParseInt(parts[0], 10, 64)
	if err != nil {
		writeError(w, err, http.StatusBadRequest)
		return
	}
	action := parts[1]
	switch action {
	case "tags":
		switch r.Method {
		case http.MethodGet:
			entry, getErr := project.Store.GetEntry(r.Context(), entryID)
			if getErr != nil {
				writeError(w, getErr, http.StatusInternalServerError)
				return
			}
			writeJSON(w, entry.Tags)
			return
		case http.MethodPost:
			var req struct {
				TagIDs []int64 `json:"tag_ids"`
			}
			if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
				writeError(w, err, http.StatusBadRequest)
				return
			}
			err = project.Store.SetEntryTags(r.Context(), entryID, req.TagIDs)
		default:
			writeMethodNotAllowed(w)
			return
		}
	case "tasks":
		switch r.Method {
		case http.MethodGet:
			tasks, getErr := project.Store.ListTasksByEntry(r.Context(), entryID)
			if getErr != nil {
				writeError(w, getErr, http.StatusInternalServerError)
				return
			}
			writeJSON(w, tasks)
			return
		case http.MethodPost:
			var req struct {
				Text string `json:"text"`
			}
			if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
				writeError(w, err, http.StatusBadRequest)
				return
			}
			task, createErr := project.Store.CreateTask(r.Context(), &entryID, req.Text)
			if createErr != nil {
				writeError(w, createErr, http.StatusInternalServerError)
				return
			}
			writeJSON(w, task)
			return
		default:
			writeMethodNotAllowed(w)
			return
		}
	case "tasks-toggle-all":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		done, toggleErr := project.Store.ToggleAllTasksDoneByEntry(r.Context(), entryID)
		if toggleErr != nil {
			writeError(w, toggleErr, http.StatusInternalServerError)
			return
		}
		writeJSON(w, map[string]any{"ok": true, "done": done})
		return
	case "tasks-delete-all":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		if err := project.Store.DeleteAllTasksByEntry(r.Context(), entryID); err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, map[string]any{"ok": true})
		return
	case "graph":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		var req struct {
			Title string  `json:"title"`
			PosX  float64 `json:"pos_x"`
			PosY  float64 `json:"pos_y"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		err = project.Store.UpsertGraphNodeMeta(r.Context(), entryID, req.Title, req.PosX, req.PosY)
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		item, getErr := project.Store.GetGraphNodeMeta(r.Context(), entryID)
		if getErr != nil {
			writeError(w, getErr, http.StatusInternalServerError)
			return
		}
		writeJSON(w, item)
		return
	case "profiles":
		if r.Method != http.MethodGet {
			writeMethodNotAllowed(w)
			return
		}
		profiles, getErr := project.Store.GetEntryProfiles(r.Context(), entryID)
		if getErr != nil {
			writeError(w, getErr, http.StatusInternalServerError)
			return
		}
		writeJSON(w, profiles)
		return
	case "relations":
		switch r.Method {
		case http.MethodGet:
			relations, getErr := project.Store.ListRelationsBySource(r.Context(), entryID)
			if getErr != nil {
				writeError(w, getErr, http.StatusInternalServerError)
				return
			}
			writeJSON(w, relations)
			return
		case http.MethodPost:
			var req struct {
				TargetIDs []int64 `json:"target_ids"`
			}
			if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
				writeError(w, err, http.StatusBadRequest)
				return
			}
			if err := project.Store.SetEntryRelations(r.Context(), entryID, req.TargetIDs); err != nil {
				writeError(w, err, http.StatusInternalServerError)
				return
			}
			relations, getErr := project.Store.ListRelationsBySource(r.Context(), entryID)
			if getErr != nil {
				writeError(w, getErr, http.StatusInternalServerError)
				return
			}
			writeJSON(w, relations)
			return
		default:
			writeMethodNotAllowed(w)
			return
		}
	case "text":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		var req struct {
			Text string `json:"text"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		err = project.Store.UpdateText(r.Context(), entryID, req.Text)
	case "notes":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		var req struct {
			Notes string `json:"notes"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		err = project.Store.UpdateNotes(r.Context(), entryID, req.Notes)
	case "favorite":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		var req struct {
			Favorite bool `json:"favorite"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		err = project.Store.SetFavorite(r.Context(), entryID, req.Favorite)
	case "trash":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		err = project.Store.MoveToTrash(r.Context(), entryID)
	case "restore":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		err = project.Store.RestoreFromTrash(r.Context(), entryID)
	case "purge":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		err = project.Store.Purge(r.Context(), entryID)
	case "link":
		if len(parts) != 3 || r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		linkID, parseErr := strconv.ParseInt(parts[2], 10, 64)
		if parseErr != nil {
			writeError(w, parseErr, http.StatusBadRequest)
			return
		}
		err = project.Store.DeleteLink(r.Context(), linkID)
	case "tag":
		if len(parts) != 3 {
			http.NotFound(w, r)
			return
		}
		tagID, parseErr := strconv.ParseInt(parts[2], 10, 64)
		if parseErr != nil {
			writeError(w, parseErr, http.StatusBadRequest)
			return
		}
		switch r.Method {
		case http.MethodPost:
			var req struct {
				Name        string `json:"name"`
				Description string `json:"description"`
				Color       string `json:"color"`
				Icon        string `json:"icon"`
			}
			if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
				writeError(w, err, http.StatusBadRequest)
				return
			}
			err = project.Store.UpdateTag(r.Context(), tagID, req.Name, req.Description, req.Color, req.Icon)
		case http.MethodDelete:
			err = project.Store.DeleteTag(r.Context(), tagID)
		default:
			writeMethodNotAllowed(w)
			return
		}
	default:
		http.NotFound(w, r)
		return
	}
	if err != nil {
		writeError(w, err, http.StatusInternalServerError)
		return
	}
	writeJSON(w, map[string]any{"ok": true})
}

func (s *Server) handleAttachmentAction(w http.ResponseWriter, r *http.Request) {
	project, ok := s.requireCurrent(w)
	if !ok {
		return
	}
	path := strings.TrimPrefix(r.URL.Path, "/api/project/attachment/")
	parts := strings.Split(strings.Trim(path, "/"), "/")
	if len(parts) != 2 {
		http.NotFound(w, r)
		return
	}
	attachmentID, err := strconv.ParseInt(parts[0], 10, 64)
	if err != nil {
		writeError(w, err, http.StatusBadRequest)
		return
	}
	attachment, absPath, err := project.Store.GetAttachment(r.Context(), attachmentID)
	if err != nil {
		writeError(w, err, http.StatusNotFound)
		return
	}
	switch parts[1] {
	case "open":
		if err := openFileLocation(absPath); err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, map[string]any{"ok": true})
	case "view":
		w.Header().Set("Content-Type", attachment.MimeType)
		w.Header().Set("Content-Disposition", fmt.Sprintf(`inline; filename=%q`, attachment.OriginalName))
		http.ServeFile(w, r, absPath)
	case "meta":
		w.Header().Set("Content-Type", "application/json")
		_, _ = io.WriteString(w, attachment.MetadataJSON)
	case "edit-new", "edit-replace", "save-frame":
		if r.Method != http.MethodPost {
			writeMethodNotAllowed(w)
			return
		}
		if err := r.ParseMultipartForm(32 << 20); err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		file, header, err := r.FormFile("image")
		if err != nil {
			writeError(w, err, http.StatusBadRequest)
			return
		}
		defer file.Close()
		name := strings.TrimSpace(r.FormValue("filename"))
		if name == "" {
			name = header.Filename
		}
		uploaded := store.UploadedFile{Name: filepath.Base(name), Reader: file, Size: header.Size, Header: http.Header(header.Header)}
		if parts[1] == "edit-new" {
			entry, err := project.Store.CreateEditedImageEntryFromAttachment(r.Context(), attachmentID, uploaded)
			if err != nil {
				writeError(w, err, http.StatusInternalServerError)
				return
			}
			writeJSON(w, entry)
			return
		}
		if parts[1] == "save-frame" {
			note := strings.TrimSpace(r.FormValue("note"))
			entry, err := project.Store.CreateVideoFrameEntryFromAttachment(r.Context(), attachmentID, uploaded, note)
			if err != nil {
				writeError(w, err, http.StatusInternalServerError)
				return
			}
			writeJSON(w, entry)
			return
		}
		updated, err := project.Store.ReplaceAttachmentImage(r.Context(), attachmentID, uploaded)
		if err != nil {
			writeError(w, err, http.StatusInternalServerError)
			return
		}
		writeJSON(w, updated)
		return
	default:
		http.NotFound(w, r)
	}
}

func (s *Server) requireCurrent(w http.ResponseWriter) (*CurrentProject, bool) {
	if s.current == nil {
		writeError(w, fmt.Errorf("no project is open"), http.StatusConflict)
		return nil, false
	}
	return s.current, true
}

func sanitizeName(name string) string {
	name = strings.TrimSpace(name)
	replacer := strings.NewReplacer("/", "-", "\\", "-", ":", "-", "*", "-", "?", "", `"`, "", "<", "", ">", "", "|", "-")
	name = replacer.Replace(name)
	if name == "" {
		return fmt.Sprintf("project-%d", time.Now().Unix())
	}
	return name
}

func openInFileManager(path string) error {
	var cmd *exec.Cmd
	switch runtime.GOOS {
	case "windows":
		cmd = exec.Command("explorer", path)
	case "darwin":
		cmd = exec.Command("open", path)
	default:
		cmd = exec.Command("xdg-open", path)
	}
	return cmd.Start()
}

func openFileLocation(path string) error {
	absPath, err := filepath.Abs(path)
	if err != nil {
		return err
	}
	var cmd *exec.Cmd
	switch runtime.GOOS {
	case "windows":
		cmd = exec.Command("explorer", "/select,", absPath)
	case "darwin":
		cmd = exec.Command("open", "-R", absPath)
	default:
		cmd = exec.Command("xdg-open", filepath.Dir(absPath))
	}
	return cmd.Start()
}

func writeMethodNotAllowed(w http.ResponseWriter) {
	writeError(w, fmt.Errorf("method not allowed"), http.StatusMethodNotAllowed)
}

func writeError(w http.ResponseWriter, err error, code int) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(code)
	_ = json.NewEncoder(w).Encode(map[string]any{"error": err.Error()})
}

func writeJSON(w http.ResponseWriter, v any) {
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(v)
}

func openBrowser(url string) error {
	var cmd *exec.Cmd
	switch runtime.GOOS {
	case "windows":
		cmd = exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
	case "darwin":
		cmd = exec.Command("open", url)
	default:
		cmd = exec.Command("xdg-open", url)
	}
	return cmd.Start()
}

func Run(addr, defaultRoot string) error {
	server, err := New(defaultRoot)
	if err != nil {
		return err
	}
	ln, err := net.Listen("tcp", addr)
	if err != nil {
		return err
	}
	url := fmt.Sprintf("http://%s", addr)
	go func() {
		time.Sleep(500 * time.Millisecond)
		if err := openBrowser(url); err != nil {
			log.Printf("browser open failed: %v", err)
		}
	}()
	log.Printf("OSINT Stividor listening on %s", addr)
	return http.Serve(ln, server.Handler())
}

func fileHeaders(header *multipart.FileHeader) http.Header {
	return http.Header(header.Header)
}
