//go:build !windows

package app

import (
	"fmt"
	"os"
	"os/exec"
	"runtime"
	"strings"
)

func selectDirectory(title string) (string, error) {
	if title == "" {
		title = "Выберите папку"
	}
	switch runtime.GOOS {
	case "darwin":
		script := fmt.Sprintf(`POSIX path of (choose folder with prompt %q)`, title)
		out, err := exec.Command("osascript", "-e", script).Output()
		if err != nil {
			return "", err
		}
		path := strings.TrimSpace(string(out))
		if path == "" {
			return "", fmt.Errorf("выбор папки отменён")
		}
		return path, nil
	default:
		for _, bin := range []string{"zenity", "kdialog"} {
			if _, err := exec.LookPath(bin); err == nil {
				if bin == "zenity" {
					out, err := exec.Command(bin, "--file-selection", "--directory", "--title", title).Output()
					if err != nil {
						return "", err
					}
					path := strings.TrimSpace(string(out))
					if path == "" {
						return "", fmt.Errorf("выбор папки отменён")
					}
					return path, nil
				}
				out, err := exec.Command(bin, "--getexistingdirectory", os.Getenv("HOME")).Output()
				if err != nil {
					return "", err
				}
				path := strings.TrimSpace(string(out))
				if path == "" {
					return "", fmt.Errorf("выбор папки отменён")
				}
				return path, nil
			}
		}
		return "", fmt.Errorf("выбор папки не поддерживается в этой системе")
	}
}
