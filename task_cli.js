import chalk from "chalk"
import { addTask, deleteTask, listTasks, updateStatus, updateTask } from "./commands.js"

const commands = ["add", "update", "delete", "list", "mark-done", "mark-in-progress"]
const usage = function () {
  const usageText = `
  todo helps you manage you todo tasks.

  usage:
    task_cli <command>

    commands can be:

    add:          used to create a new task
    list:         used to retrieve your tasks (filter : todo, in-progress, done)
    delete:       used to delete your task
    update:       used to update your task
    mark-done:    used to mark done your task
    mark-in-progress: used to mark progress of your task
  `

  console.log(usageText)
}
function errLog(message, exit = true) {
  console.log(chalk.red(message))
  if (exit) process.exit(1)
}
if (process.argv.length < 3) {
  usage()
  errLog("Please Provide at leat one command")
}
const command = process.argv[2]


switch (command) {
  case "add":
    if (process.argv.length < 4) {
      errLog("Please Provide Task Description")
    }
    addTask(process.argv[3])
    break;
  case "update":
    if (process.argv.length < 5) {
      errLog("Please Provide Task id & description")
    }
    updateTask(process.argv[3], process.argv[4])
    break;
  case "delete":
    if (process.argv.length < 4) {
      errLog("Please Provide Task id ")
    }
    deleteTask(process.argv[3])
    break;
  case "list":
    if (process.argv.length === 4 && ["todo", "in-progress", "done"].indexOf(process.argv[3]) === -1) {
      errLog("Invalid List Option")
    }
    listTasks(process.argv[3])
    break;
  case "mark-done":
    if (process.argv.length < 4) {
      errLog("Please Provide Task id ")
    }
    updateStatus(process.argv[3], "done")
    break;
  case "mark-in-progress":
    if (process.argv.length < 4) {
      errLog("Please Provide Task id ")
    }
    updateStatus(process.argv[3], "in-progress")
    break;
  default:
    errLog("Invalid Command")
    break;
}