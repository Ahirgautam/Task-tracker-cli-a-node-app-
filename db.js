import Database from "better-sqlite3";

export const db = Database("taskDB.db")

try {
    db.prepare(`
        create table if not exists tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            description TEXT NOT NULL,
            status TEXT NOT NULL CHECK(status IN ('todo', 'in-progress', 'done')),
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )    
    `).run()

}
catch (err) {
    console.log("Error in Starting databse", err)
}

export default db
