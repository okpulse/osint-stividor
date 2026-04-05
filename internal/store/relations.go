package store

import (
	"context"
	"database/sql"
	"time"
)

type Relation struct {
	ID            int64  `json:"id"`
	SourceEntryID int64  `json:"source_entry_id"`
	TargetEntryID int64  `json:"target_entry_id"`
	CreatedAt     string `json:"created_at"`
}

func (db *DB) ListRelations(ctx context.Context) ([]Relation, error) {
	rows, err := db.sql.QueryContext(ctx, `SELECT id, source_entry_id, target_entry_id, created_at FROM entry_relations ORDER BY source_entry_id ASC, target_entry_id ASC, id ASC`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out []Relation
	for rows.Next() {
		var rel Relation
		if err := rows.Scan(&rel.ID, &rel.SourceEntryID, &rel.TargetEntryID, &rel.CreatedAt); err != nil {
			return nil, err
		}
		out = append(out, rel)
	}
	return out, rows.Err()
}

func (db *DB) ListRelationsBySource(ctx context.Context, sourceEntryID int64) ([]Relation, error) {
	rows, err := db.sql.QueryContext(ctx, `SELECT id, source_entry_id, target_entry_id, created_at FROM entry_relations WHERE source_entry_id = ? ORDER BY target_entry_id ASC, id ASC`, sourceEntryID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out []Relation
	for rows.Next() {
		var rel Relation
		if err := rows.Scan(&rel.ID, &rel.SourceEntryID, &rel.TargetEntryID, &rel.CreatedAt); err != nil {
			return nil, err
		}
		out = append(out, rel)
	}
	return out, rows.Err()
}

func (db *DB) SetEntryRelations(ctx context.Context, sourceEntryID int64, targetEntryIDs []int64) error {
	tx, err := db.sql.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if _, err := tx.ExecContext(ctx, `DELETE FROM entry_relations WHERE source_entry_id = ?`, sourceEntryID); err != nil {
		return err
	}
	seen := map[int64]struct{}{}
	now := time.Now().UTC().Format(time.RFC3339)
	for _, targetID := range targetEntryIDs {
		if targetID <= 0 || targetID == sourceEntryID {
			continue
		}
		if _, ok := seen[targetID]; ok {
			continue
		}
		seen[targetID] = struct{}{}
		var exists int
		if err := tx.QueryRowContext(ctx, `SELECT COUNT(1) FROM entries WHERE id = ?`, targetID).Scan(&exists); err != nil {
			return err
		}
		if exists == 0 {
			continue
		}
		if _, err := tx.ExecContext(ctx, `INSERT INTO entry_relations(source_entry_id, target_entry_id, created_at) VALUES(?, ?, ?)`, sourceEntryID, targetID, now); err != nil {
			return err
		}
	}
	return tx.Commit()
}

func (db *DB) ListRelationTargetIDs(ctx context.Context, sourceEntryID int64) ([]int64, error) {
	rows, err := db.sql.QueryContext(ctx, `SELECT target_entry_id FROM entry_relations WHERE source_entry_id = ? ORDER BY target_entry_id ASC, id ASC`, sourceEntryID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out []int64
	for rows.Next() {
		var targetID sql.NullInt64
		if err := rows.Scan(&targetID); err != nil {
			return nil, err
		}
		if targetID.Valid {
			out = append(out, targetID.Int64)
		}
	}
	return out, rows.Err()
}
