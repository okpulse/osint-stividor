package project

import (
	"fmt"
	"os"
	"path/filepath"
)

const (
	DBFileName = "stividor.db"
)

type Layout struct {
	RootDir   string
	DBPath    string
	FilesDir  string
	DocsDir   string
	ImagesDir string
	VideosDir string
	OtherDir  string
	TrashDir  string
}

func Build(rootDir string) Layout {
	filesDir := filepath.Join(rootDir, "files")
	return Layout{
		RootDir:   rootDir,
		DBPath:    filepath.Join(rootDir, DBFileName),
		FilesDir:  filesDir,
		DocsDir:   filepath.Join(filesDir, "documents"),
		ImagesDir: filepath.Join(filesDir, "images"),
		VideosDir: filepath.Join(filesDir, "videos"),
		OtherDir:  filepath.Join(filesDir, "other"),
		TrashDir:  filepath.Join(rootDir, "trash"),
	}
}

func Ensure(rootDir string) (Layout, error) {
	if rootDir == "" {
		return Layout{}, fmt.Errorf("empty project directory")
	}
	layout := Build(rootDir)
	for _, dir := range []string{layout.RootDir, layout.FilesDir, layout.DocsDir, layout.ImagesDir, layout.VideosDir, layout.OtherDir, layout.TrashDir} {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return Layout{}, err
		}
	}
	return layout, nil
}

func Exists(rootDir string) (Layout, error) {
	if rootDir == "" {
		return Layout{}, fmt.Errorf("empty project directory")
	}
	layout := Build(rootDir)
	if _, err := os.Stat(layout.DBPath); err != nil {
		if os.IsNotExist(err) {
			return Layout{}, fmt.Errorf("в выбранном каталоге файлы проекта не обнаружены")
		}
		return Layout{}, err
	}
	return layout, nil
}
