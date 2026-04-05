package config

import (
	"encoding/json"
	"github.com/okpulse/osint-stividor/internal/project"
	"os"
	"path/filepath"
	"time"
)

type RecentProject struct {
	Name       string    `json:"name"`
	Path       string    `json:"path"`
	LastOpened time.Time `json:"last_opened"`
}

type Registry struct {
	Recent []RecentProject `json:"recent"`
}

type Store struct {
	path string
}

func NewStore() (*Store, error) {
	baseDir, err := recentBaseDir()
	if err != nil {
		return nil, err
	}
	if err := os.MkdirAll(baseDir, 0o755); err != nil {
		return nil, err
	}
	return &Store{path: filepath.Join(baseDir, "recent-projects.json")}, nil
}

func recentBaseDir() (string, error) {
	wd, err := os.Getwd()
	if err == nil && wd != "" {
		return filepath.Join(wd, ".osint-stividor"), nil
	}

	exePath, err := os.Executable()
	if err == nil && exePath != "" {
		return filepath.Join(filepath.Dir(exePath), ".osint-stividor"), nil
	}

	return "", err
}

func (s *Store) Load() (Registry, error) {
	data, err := os.ReadFile(s.path)
	if err != nil {
		if os.IsNotExist(err) {
			return Registry{}, nil
		}
		return Registry{}, err
	}
	var reg Registry
	if err := json.Unmarshal(data, &reg); err != nil {
		return Registry{}, err
	}

	filtered := make([]RecentProject, 0, len(reg.Recent))
	for _, item := range reg.Recent {
		if _, err := project.Exists(item.Path); err == nil {
			filtered = append(filtered, item)
		}
	}
	reg.Recent = filtered
	return reg, nil
}

func (s *Store) Save(reg Registry) error {
	data, err := json.MarshalIndent(reg, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(s.path, data, 0o644)
}

func (s *Store) Upsert(name, path string) error {
	reg, err := s.Load()
	if err != nil {
		return err
	}
	now := time.Now()
	updated := false
	for i := range reg.Recent {
		if reg.Recent[i].Path == path {
			reg.Recent[i].Name = name
			reg.Recent[i].LastOpened = now
			updated = true
			break
		}
	}
	if !updated {
		reg.Recent = append([]RecentProject{{Name: name, Path: path, LastOpened: now}}, reg.Recent...)
	}
	if len(reg.Recent) > 20 {
		reg.Recent = reg.Recent[:20]
	}
	return s.Save(reg)
}

func (s *Store) Remove(path string) error {
	reg, err := s.Load()
	if err != nil {
		return err
	}
	filtered := make([]RecentProject, 0, len(reg.Recent))
	for _, item := range reg.Recent {
		if item.Path != path {
			filtered = append(filtered, item)
		}
	}
	reg.Recent = filtered
	return s.Save(reg)
}
