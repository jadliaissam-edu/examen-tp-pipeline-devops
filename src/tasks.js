import _ from "lodash";

export const PRIORITIES = ["low", "medium", "high"];

const tasks = new Map();
let nextId = 1;

export function validateTask({ title, priority = "medium" } = {}) {
  if (typeof title !== "string" || title.trim() === "") return "title is required";
  if (title.length > 100) return "title must be at most 100 characters";
  if (!PRIORITIES.includes(priority)) return `priority must be one of ${PRIORITIES.join(", ")}`;
  return null;
}

export function createTask({ title, priority = "medium" }) {
  const task = { id: nextId++, title: title.trim(), priority, done: false };
  tasks.set(task.id, task);
  return task;
}

export function listTasks() {
  return _.orderBy([...tasks.values()], ["done", "id"], ["asc", "asc"]);
}

export function completeTask(id) {
  const task = tasks.get(id);
  if (!task) return null;
  task.done = true;
  return task;
}

export function deleteTask(id) {
  return tasks.delete(id);
}

export function resetTasks() {
  tasks.clear();
  nextId = 1;
}
