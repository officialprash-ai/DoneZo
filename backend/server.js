const express = require("express");
const cors = require("cors");
const tasksRouter = require("./routes/tasks");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check (useful for deploy platforms)
app.get("/", (_req, res) => {
  res.json({ name: "DoneZo API", status: "ok", endpoints: ["/tasks"] });
});

app.use("/tasks", tasksRouter);

// 404
app.use((_req, res) => res.status(404).json({ error: "Not found" }));

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

app.listen(PORT, () => {
  console.log(`DoneZo API running on http://localhost:${PORT}`);
});
