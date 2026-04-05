//go:build windows

package app

import (
	"fmt"
	"syscall"
	"unsafe"
)

const (
	biReturnOnlyFSDirs   = 0x0001
	biNewDialogStyle     = 0x0040
	biEditBox            = 0x0010
	maxWindowsPathLength = 260
)

type browseInfo struct {
	hwndOwner      uintptr
	pidlRoot       uintptr
	pszDisplayName *uint16
	lpszTitle      *uint16
	ulFlags        uint32
	lpfn           uintptr
	lParam         uintptr
	iImage         int32
}

var (
	shell32                  = syscall.NewLazyDLL("shell32.dll")
	ole32                    = syscall.NewLazyDLL("ole32.dll")
	user32                   = syscall.NewLazyDLL("user32.dll")
	procSHBrowseForFolderW   = shell32.NewProc("SHBrowseForFolderW")
	procSHGetPathFromIDListW = shell32.NewProc("SHGetPathFromIDListW")
	procCoTaskMemFree        = ole32.NewProc("CoTaskMemFree")
	procGetForegroundWindow  = user32.NewProc("GetForegroundWindow")
)

func selectDirectory(title string) (string, error) {
	if title == "" {
		title = "Выберите папку"
	}

	titlePtr, err := syscall.UTF16PtrFromString(title)
	if err != nil {
		return "", err
	}

	displayName := make([]uint16, maxWindowsPathLength)
	hwndOwner, _, _ := procGetForegroundWindow.Call()
	bi := browseInfo{
		hwndOwner:      hwndOwner,
		pszDisplayName: &displayName[0],
		lpszTitle:      titlePtr,
		ulFlags:        biReturnOnlyFSDirs | biNewDialogStyle | biEditBox,
	}

	pidl, _, callErr := procSHBrowseForFolderW.Call(uintptr(unsafe.Pointer(&bi)))
	if pidl == 0 {
		if callErr != syscall.Errno(0) && callErr.Error() != "The operation completed successfully." {
			return "", callErr
		}
		return "", fmt.Errorf("выбор папки отменён")
	}
	defer procCoTaskMemFree.Call(pidl)

	buf := make([]uint16, maxWindowsPathLength)
	ok, _, callErr := procSHGetPathFromIDListW.Call(pidl, uintptr(unsafe.Pointer(&buf[0])))
	if ok == 0 {
		if callErr != syscall.Errno(0) && callErr.Error() != "The operation completed successfully." {
			return "", callErr
		}
		return "", fmt.Errorf("не удалось получить путь к выбранной папке")
	}

	path := syscall.UTF16ToString(buf)
	if path == "" {
		return "", fmt.Errorf("выбор папки отменён")
	}
	return path, nil
}
