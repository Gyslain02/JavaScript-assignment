import { tasks } from "./storage.js";

export const addTask = (task) => {
  if (typeof task !== "string" || task.trim() === "") return "Invalid task";
  tasks.push(task);
  return `Task "${task}" added.`;
};

export const removeTask = (task) => {
  const index = tasks.indexOf(task);
  if (index === -1) return `Task "${task}" not found.`;
  tasks.splice(index, 1);
  return `Task "${task}" removed.`;
};

export const listTasks = () => {
  if (tasks.length === 0) return "No tasks available.";
  return `Tasks: ${tasks.join(", ")}`;
};
