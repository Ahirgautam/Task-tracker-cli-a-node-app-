# Task Tracker CLI

A simple Node.js command-line task manager built with SQLite and JavaScript.
[text](https://roadmap.sh/projects/task-tracker)
## Features

- Add new tasks
- View all tasks or filter by status
- Update task description
- Delete tasks
- Mark tasks as done or in progress
- Stores data in a local SQLite database

## Tech Stack

- Node.js
- SQLite via better-sqlite3
- Chalk for colored terminal output

## Project Structure

- `task_cli.js` - CLI entry point and command parsing
- `commands.js` - task operations
- `db.js` - database connection and table creation
- `taskDB.db` - SQLite database file created at runtime

## Installation

1. Open the project folder:

```bash
cd task_tracker_cli
```

2. Install dependencies:

```bash
npm install
```

## Usage

### Add a task

```bash
node task_cli.js add "Buy groceries"
```

### List tasks

```bash
node task_cli.js list
```

Filter by status:

```bash
node task_cli.js list todo
node task_cli.js list in-progress
node task_cli.js list done
```

### Update a task

```bash
node task_cli.js update 1 "Buy groceries and vegetables"
```

### Delete a task

```bash
node task_cli.js delete 1
```

### Mark task as done

```bash
node task_cli.js mark-done 1
```

### Mark task as in progress

```bash
node task_cli.js mark-in-progress 1
```

## Supported Task Statuses

- `todo`
- `in-progress`
- `done`

## Database

The app creates a SQLite database named `taskDB.db` in the project root and creates a `tasks` table automatically if it does not already exist.

## Example

```bash
node task_cli.js add "Write README"
node task_cli.js add "Fix bug in API"
node task_cli.js list
node task_cli.js mark-done 1
```

## Notes

This project is a beginner-friendly CLI application for learning how to combine:

- command-line argument parsing
- SQLite database operations
- Node.js modular structure
- simple terminal-based user interaction
