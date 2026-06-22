import Database from 'better-sqlite3'; import path from 'path'; const db = new Database(path.join(process.cwd(), 'taskflow.db')); db.exec("CREATE TABLE IF NOT EXISTS tasks (id TEXT PRIMARY KEY, title TEXT, status TEXT);"); export default db;

// WAL mode

// Order DESC
