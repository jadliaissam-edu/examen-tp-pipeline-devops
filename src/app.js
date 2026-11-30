import express from "express";

import { ADMIN_TOKEN } from "./config.js";
import { completeTask, createTask, deleteTask, listTasks, validateTask } from "./tasks.js";

export const app = express();
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.get("/tasks", (_req, res) => res.json(listTasks()));

app.post("/tasks", (req, res) => {
  const error = validateTask(req.body);
  if (error) return res.status(422).json({ error });
  res.status(201).json(createTask(req.body));
});

app.patch("/tasks/:id/done", (req, res) => {
  const task = completeTask(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "task not found" });
  res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
  if (req.get("Authorization") !== `Bearer ${ADMIN_TOKEN}`) {
    return res.status(401).json({ error: "unauthorized" });
  }
  if (!deleteTask(Number(req.params.id))) return res.status(404).json({ error: "task not found" });
  res.status(204).end();
});
