const express = require("express");
const crypto = require("crypto");
const { readTasks, writeTasks } = require("../store");

const router = express.Router();

const PRIORITIES = ["low", "medium", "high"];

// Task model:
// { id: string, title: string, description: string, completed: bool, priority: string, createdAt: ISO }
function buildTask({ title, description, completed, priority }) {
  return {
    id: crypto.randomUUID(),
    title: String(title).trim(),
    description: description ? String(description).trim() : "",
    completed: Boolean(completed),
    priority: PRIORITIES.includes(priority) ? priority : "medium",
    createdAt: new Date().toISOString(),
  };
}

function validate(body) {
  if (!body || typeof body.title !== "string" || !body.title.trim()) {
    return "Title is required";
  }
  if (body.priority && !PRIORITIES.includes(body.priority)) {
    return "Priority must be low, medium, or high";
  }
  return null;
}

// GET /tasks - all tasks
router.get("/", (_req, res) => {
  res.json(readTasks());
});

// GET /tasks/:id - one task
router.get("/:id", (req, res) => {
  const task = readTasks().find((t) => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

// POST /tasks - add
router.post("/", (req, res) => {
  const err = validate(req.body);
  if (err) return res.status(400).json({ error: err });
  const tasks = readTasks();
  const task = buildTask(req.body);
  tasks.push(task);
  writeTasks(tasks);
  res.status(201).json(task);
});

// PUT /tasks/:id - edit
router.put("/:id", (req, res) => {
  const tasks = readTasks();
  const idx = tasks.findIndex((t) => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Task not found" });

  const body = req.body || {};
  if (body.title !== undefined && !String(body.title).trim()) {
    return res.status(400).json({ error: "Title cannot be empty" });
  }
  if (body.priority && !PRIORITIES.includes(body.priority)) {
    return res.status(400).json({ error: "Invalid priority" });
  }

  const current = tasks[idx];
  tasks[idx] = {
    ...current,
    title: body.title !== undefined ? String(body.title).trim() : current.title,
    description:
      body.description !== undefined
        ? String(body.description).trim()
        : current.description,
    completed:
      body.completed !== undefined ? Boolean(body.completed) : current.completed,
    priority: body.priority || current.priority,
  };
  writeTasks(tasks);
  res.json(tasks[idx]);
});

// DELETE /tasks/:id
router.delete("/:id", (req, res) => {
  const tasks = readTasks();
  const idx = tasks.findIndex((t) => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Task not found" });
  const [removed] = tasks.splice(idx, 1);
  writeTasks(tasks);
  res.json(removed);
});

module.exports = router;
