package store

import (
	"context"
	"time"
)

func (db *DB) ListGraphNodeMeta(ctx context.Context) ([]GraphNodeMeta, error) {
	rows, err := db.sql.QueryContext(ctx, `SELECT entry_id, title, pos_x, pos_y, updated_at FROM entry_graph_meta ORDER BY entry_id ASC`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out []GraphNodeMeta
	for rows.Next() {
		var item GraphNodeMeta
		if err := rows.Scan(&item.EntryID, &item.Title, &item.PosX, &item.PosY, &item.UpdatedAt); err != nil {
			return nil, err
		}
		out = append(out, item)
	}
	return out, rows.Err()
}

func (db *DB) UpsertGraphNodeMeta(ctx context.Context, entryID int64, title string, posX, posY float64) error {
	now := time.Now().UTC().Format(time.RFC3339)
	_, err := db.sql.ExecContext(ctx, `
		INSERT INTO entry_graph_meta(entry_id, title, pos_x, pos_y, updated_at) VALUES(?, ?, ?, ?, ?)
		ON CONFLICT(entry_id) DO UPDATE SET title=excluded.title, pos_x=excluded.pos_x, pos_y=excluded.pos_y, updated_at=excluded.updated_at
	`, entryID, title, posX, posY, now)
	return err
}

func (db *DB) GetGraphNodeMeta(ctx context.Context, entryID int64) (GraphNodeMeta, error) {
	var item GraphNodeMeta
	err := db.sql.QueryRowContext(ctx, `SELECT entry_id, title, pos_x, pos_y, updated_at FROM entry_graph_meta WHERE entry_id = ?`, entryID).Scan(&item.EntryID, &item.Title, &item.PosX, &item.PosY, &item.UpdatedAt)
	return item, err
}
