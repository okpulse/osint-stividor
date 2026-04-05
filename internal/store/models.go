package store

import "time"

type ProjectInfo struct {
	Name string `json:"name"`
	Path string `json:"path"`
}

type Entry struct {
	ID         int64        `json:"id"`
	CreatedAt  time.Time    `json:"created_at"`
	Text       string       `json:"text"`
	Notes      string       `json:"notes"`
	DeletedAt  *time.Time   `json:"deleted_at,omitempty"`
	IsFavorite bool         `json:"is_favorite"`
	Links      []Link       `json:"links"`
	Files      []Attachment `json:"files"`
	Tags       []Tag        `json:"tags"`
}

type Link struct {
	ID        int64  `json:"id"`
	EntryID   int64  `json:"entry_id"`
	URL       string `json:"url"`
	IsDeleted bool   `json:"is_deleted"`
}

type Attachment struct {
	ID           int64  `json:"id"`
	EntryID      int64  `json:"entry_id"`
	OriginalName string `json:"original_name"`
	StoredRel    string `json:"stored_rel"`
	Category     string `json:"category"`
	MimeType     string `json:"mime_type"`
	SizeBytes    int64  `json:"size_bytes"`
	MetadataJSON string `json:"metadata_json"`
}

type Tag struct {
	ID          int64  `json:"id"`
	Name        string `json:"name"`
	Description string `json:"description"`
	Color       string `json:"color"`
	Icon        string `json:"icon"`
	CreatedAt   string `json:"created_at,omitempty"`
	UpdatedAt   string `json:"updated_at,omitempty"`
}

type GraphNodeMeta struct {
	EntryID   int64   `json:"entry_id"`
	Title     string  `json:"title"`
	PosX      float64 `json:"pos_x"`
	PosY      float64 `json:"pos_y"`
	UpdatedAt string  `json:"updated_at,omitempty"`
}
