import chalk from "chalk"
import db from "./db.js"

export function addTask(description) {
    try {
        const preparedSt = db.prepare("insert into tasks(description,status) values(?, ?)")

        const t = preparedSt.run(description, "todo")

        console.log(chalk.green(`Task added successfully (ID: ${t.lastInsertRowid})`))
    }
    catch (err) {
        console.log(chalk.red("FAILD TO ADD TASK !"))
    }
}

export function listTasks(status) {
    let tasks;
    try {

        tasks = !status ? db.prepare("select * from tasks").all() : db.prepare("select * from tasks where status = ?").get(status);
        console.table(tasks)
    }
    catch (err) {
        console.log(chalk.red("FAILD TO FETCH TASKS !"))
    }
}

export function updateTask(id, description) {
    try {
        db.prepare("update tasks set description = ? where id = ?").run(description, id)
        console.log(chalk.green("TASK UPDATED SUCCESSFULLY"))
    }
    catch (err) {
        console.log(chalk.red("FAILD TO UPDATE TASK !"))
    }
}

export function deleteTask(id) {
    try {
        db.prepare("delete from tasks where id = ?").run(id)
        console.log(chalk.green("TASK DELETED SUCCESSFULLY"))
    }
    catch (err) {
        console.log(chalk.red("FAILD TO DELETE TASK !"))
    }
}

export function updateStatus(id, status) {
    try {
        db.prepare("update tasks set status = ? where id = ?").run(status, id)
        console.log(chalk.green("TASK STATUS UPDATED SUCCESSFULLY"))
    }
    catch (err) {
        console.log(chalk.red("FAILD TO DELETE TASK !"))
    }
}

