package config

import (
	"encoding/json"
	"os"
	"path/filepath"
)

type UISettings struct {
	Language string `json:"language"`
}

type SettingsStore struct {
	path string
}

func NewSettingsStore() (*SettingsStore, error) {
	baseDir, err := recentBaseDir()
	if err != nil {
		return nil, err
	}
	if err := os.MkdirAll(baseDir, 0o755); err != nil {
		return nil, err
	}
	return &SettingsStore{path: filepath.Join(baseDir, "ui-settings.json")}, nil
}

func (s *SettingsStore) Load() (UISettings, error) {
	data, err := os.ReadFile(s.path)
	if err != nil {
		if os.IsNotExist(err) {
			return UISettings{Language: "ru"}, nil
		}
		return UISettings{}, err
	}
	var cfg UISettings
	if err := json.Unmarshal(data, &cfg); err != nil {
		return UISettings{}, err
	}
	if cfg.Language == "" {
		cfg.Language = "ru"
	}
	return cfg, nil
}

func (s *SettingsStore) Save(cfg UISettings) error {
	if cfg.Language == "" {
		cfg.Language = "ru"
	}
	data, err := json.MarshalIndent(cfg, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(s.path, data, 0o644)
}
