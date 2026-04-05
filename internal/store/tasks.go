package store

import (
	"context"
	"database/sql"
	"fmt"
	"strings"
	"time"
)

type Task struct {
	ID          int64  `json:"id"`
	EntryID     *int64 `json:"entry_id,omitempty"`
	Text        string `json:"text"`
	IsDone      bool   `json:"is_done"`
	IsImportant bool   `json:"is_important"`
	Position    int    `json:"position"`
	CreatedAt   string `json:"created_at"`
	UpdatedAt   string `json:"updated_at"`
}

func (db *DB) ListTasks(ctx context.Context) ([]Task, error) {
	rows, err := db.sql.QueryContext(ctx, `
        SELECT id, entry_id, text, is_done, is_important, position, created_at, updated_at
        FROM tasks
        ORDER BY CASE WHEN entry_id IS NULL THEN 1 ELSE 0 END ASC, entry_id DESC, position ASC, id ASC`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	return scanTasks(rows)
}

func (db *DB) ListTasksByEntry(ctx context.Context, entryID int64) ([]Task, error) {
	rows, err := db.sql.QueryContext(ctx, `
        SELECT id, entry_id, text, is_done, is_important, position, created_at, updated_at
        FROM tasks
        WHERE entry_id = ?
        ORDER BY position ASC, id ASC`, entryID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	return scanTasks(rows)
}

func (db *DB) ListProjectTasks(ctx context.Context) ([]Task, error) {
	rows, err := db.sql.QueryContext(ctx, `
        SELECT id, entry_id, text, is_done, is_important, position, created_at, updated_at
        FROM tasks
        WHERE entry_id IS NULL
        ORDER BY position ASC, id ASC`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	return scanTasks(rows)
}

func scanTasks(rows *sql.Rows) ([]Task, error) {
	var result []Task
	for rows.Next() {
		var t Task
		var entryID sql.NullInt64
		var done, important int
		if err := rows.Scan(&t.ID, &entryID, &t.Text, &done, &important, &t.Position, &t.CreatedAt, &t.UpdatedAt); err != nil {
			return nil, err
		}
		if entryID.Valid {
			v := entryID.Int64
			t.EntryID = &v
		}
		t.IsDone = done != 0
		t.IsImportant = important != 0
		result = append(result, t)
	}
	return result, rows.Err()
}

func (db *DB) CreateTask(ctx context.Context, entryID *int64, text string) (Task, error) {
	clean := strings.TrimSpace(text)
	if clean == "" {
		clean = defaultTaskText()
	}
	now := time.Now().UTC().Format(time.RFC3339)
	position, err := db.nextTaskPosition(ctx, entryID)
	if err != nil {
		return Task{}, err
	}
	res, err := db.sql.ExecContext(ctx, `
        INSERT INTO tasks(entry_id, text, is_done, is_important, position, created_at, updated_at)
        VALUES(?, ?, 0, 0, ?, ?, ?)`, nullableInt64(entryID), clean, position, now, now)
	if err != nil {
		return Task{}, err
	}
	id, err := res.LastInsertId()
	if err != nil {
		return Task{}, err
	}
	return db.GetTask(ctx, id)
}

func (db *DB) GetTask(ctx context.Context, taskID int64) (Task, error) {
	row := db.sql.QueryRowContext(ctx, `
        SELECT id, entry_id, text, is_done, is_important, position, created_at, updated_at
        FROM tasks WHERE id = ?`, taskID)
	var t Task
	var entryID sql.NullInt64
	var done, important int
	if err := row.Scan(&t.ID, &entryID, &t.Text, &done, &important, &t.Position, &t.CreatedAt, &t.UpdatedAt); err != nil {
		return Task{}, err
	}
	if entryID.Valid {
		v := entryID.Int64
		t.EntryID = &v
	}
	t.IsDone = done != 0
	t.IsImportant = important != 0
	return t, nil
}

func (db *DB) UpdateTaskText(ctx context.Context, taskID int64, text string) error {
	clean := strings.TrimSpace(text)
	if clean == "" {
		clean = defaultTaskText()
	}
	_, err := db.sql.ExecContext(ctx, `UPDATE tasks SET text = ?, updated_at = ? WHERE id = ?`, clean, time.Now().UTC().Format(time.RFC3339), taskID)
	return err
}

func (db *DB) SetTaskDone(ctx context.Context, taskID int64, done bool) error {
	val := 0
	if done {
		val = 1
	}
	_, err := db.sql.ExecContext(ctx, `UPDATE tasks SET is_done = ?, updated_at = ? WHERE id = ?`, val, time.Now().UTC().Format(time.RFC3339), taskID)
	return err
}

func (db *DB) SetTaskImportant(ctx context.Context, taskID int64, important bool) error {
	val := 0
	if important {
		val = 1
	}
	_, err := db.sql.ExecContext(ctx, `UPDATE tasks SET is_important = ?, updated_at = ? WHERE id = ?`, val, time.Now().UTC().Format(time.RFC3339), taskID)
	return err
}

func (db *DB) DeleteTask(ctx context.Context, taskID int64) error {
	task, err := db.GetTask(ctx, taskID)
	if err != nil {
		return err
	}
	tx, err := db.sql.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if _, err := tx.ExecContext(ctx, `DELETE FROM tasks WHERE id = ?`, taskID); err != nil {
		return err
	}
	if err := compactTaskPositions(ctx, tx, task.EntryID); err != nil {
		return err
	}
	return tx.Commit()
}

func (db *DB) ToggleAllTasksDoneByEntry(ctx context.Context, entryID int64) (bool, error) {
	var remaining int
	if err := db.sql.QueryRowContext(ctx, `SELECT COUNT(1) FROM tasks WHERE entry_id = ? AND is_done = 0`, entryID).Scan(&remaining); err != nil {
		return false, err
	}
	nextDone := remaining > 0
	value := 0
	if nextDone {
		value = 1
	}
	_, err := db.sql.ExecContext(ctx, `UPDATE tasks SET is_done = ?, updated_at = ? WHERE entry_id = ?`, value, time.Now().UTC().Format(time.RFC3339), entryID)
	return nextDone, err
}

func (db *DB) DeleteAllTasksByEntry(ctx context.Context, entryID int64) error {
	_, err := db.sql.ExecContext(ctx, `DELETE FROM tasks WHERE entry_id = ?`, entryID)
	return err
}

func (db *DB) DeleteAllProjectTasks(ctx context.Context) error {
	_, err := db.sql.ExecContext(ctx, `DELETE FROM tasks WHERE entry_id IS NULL`)
	return err
}

func (db *DB) nextTaskPosition(ctx context.Context, entryID *int64) (int, error) {
	q := `SELECT COALESCE(MAX(position), 0) FROM tasks WHERE entry_id `
	arg := nullableInt64(entryID)
	if entryID == nil {
		q += `IS NULL`
		var max int
		if err := db.sql.QueryRowContext(ctx, q).Scan(&max); err != nil {
			return 0, err
		}
		return max + 1, nil
	}
	q += `= ?`
	var max int
	if err := db.sql.QueryRowContext(ctx, q, arg).Scan(&max); err != nil {
		return 0, err
	}
	return max + 1, nil
}

func compactTaskPositions(ctx context.Context, tx *sql.Tx, entryID *int64) error {
	var rows *sql.Rows
	var err error
	if entryID == nil {
		rows, err = tx.QueryContext(ctx, `SELECT id FROM tasks WHERE entry_id IS NULL ORDER BY position ASC, id ASC`)
	} else {
		rows, err = tx.QueryContext(ctx, `SELECT id FROM tasks WHERE entry_id = ? ORDER BY position ASC, id ASC`, *entryID)
	}
	if err != nil {
		return err
	}
	defer rows.Close()
	pos := 1
	for rows.Next() {
		var id int64
		if err := rows.Scan(&id); err != nil {
			return err
		}
		if _, err := tx.ExecContext(ctx, `UPDATE tasks SET position = ? WHERE id = ?`, pos, id); err != nil {
			return err
		}
		pos++
	}
	return rows.Err()
}

func nullableInt64(value *int64) any {
	if value == nil {
		return nil
	}
	return *value
}

func defaultTaskText() string {
	return ""
}

func (db *DB) taskExists(ctx context.Context, taskID int64) error {
	var exists int
	if err := db.sql.QueryRowContext(ctx, `SELECT COUNT(1) FROM tasks WHERE id = ?`, taskID).Scan(&exists); err != nil {
		return err
	}
	if exists == 0 {
		return fmt.Errorf("task not found")
	}
	return nil
}
