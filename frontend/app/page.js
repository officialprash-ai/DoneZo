"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Snackbar, Alert, CircularProgress, Dialog, DialogContent, DialogContentText, DialogActions, Button } from "@mui/material";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TaskCard from "../components/TaskCard";
import TaskFormDialog from "../components/TaskFormDialog";
import { PRIORITY_ORDER } from "../components/priority";
import TaskService from "../lib/api";
const FILTERS = [ { key: "all", label: "All" }, { key: "active", label: "Active" }, { key: "done", label: "Done" } ];
export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [snack, setSnack] = useState({ open: false, msg: "", severity: "success" });
  const notify = (msg, severity = "success") => setSnack({ open: true, msg, severity });
  const load = async () => {
    try { setLoading(true); setTasks(await TaskService.getAll()); }
    catch { notify("Couldn't reach your tasks. Is the server running?", "error"); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const handleSubmit = async (form, id) => {
    try {
      if (id) { const updated = await TaskService.update(id, form); setTasks((prev) => prev.map((t) => (t.id === id ? updated : t))); notify("Task updated"); }
      else { const created = await TaskService.create(form); setTasks((prev) => [...prev, created]); notify("Task added"); }
      setFormOpen(false); setEditing(null);
    } catch { notify("Save failed", "error"); }
  };
  const handleToggle = async (task) => {
    try { const updated = await TaskService.update(task.id, { completed: !task.completed }); setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t))); notify(updated.completed ? "Nice — one less to do" : "Back on the list"); }
    catch { notify("Update failed", "error"); }
  };
  const confirmDelete = async () => {
    try { await TaskService.remove(toDelete.id); setTasks((prev) => prev.filter((t) => t.id !== toDelete.id)); notify("Task deleted"); }
    catch { notify("Delete failed", "error"); }
    finally { setToDelete(null); }
  };
  const counts = useMemo(() => ({ all: tasks.length, active: tasks.filter((t) => !t.completed).length, done: tasks.filter((t) => t.completed).length }), [tasks]);
  const visible = useMemo(() => {
    let list = tasks;
    if (filter === "active") list = list.filter((t) => !t.completed);
    if (filter === "done") list = list.filter((t) => t.completed);
    return [...list].sort((a, b) => { if (a.completed !== b.completed) return a.completed ? 1 : -1; return (PRIORITY_ORDER[a.priority] ?? 1) - (PRIORITY_ORDER[b.priority] ?? 1); });
  }, [tasks, filter]);
  return (
    <main>
      <Navbar onAdd={() => { setEditing(null); setFormOpen(true); }} />
      <Hero total={tasks.length} done={counts.done} />
      <section className="container px-3 px-md-4 pt-4 pb-5">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div className="d-flex align-items-center" style={{ gap: 4, background: "rgba(28,26,22,0.05)", padding: 4, borderRadius: 10 }}>
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button key={f.key} onClick={() => setFilter(f.key)} className="mono" style={{ border: 0, cursor: "pointer", fontSize: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.1em", padding: "7px 14px", borderRadius: 7, color: active ? "var(--card)" : "var(--ink-soft)", background: active ? "var(--ink)" : "transparent", transition: "all .2s" }}>
                  {f.label} <span style={{ opacity: 0.6 }}>{counts[f.key]}</span>
                </button>
              );
            })}
          </div>
          <span className="mono" style={{ color: "var(--ink-faint)", fontSize: 12, letterSpacing: "0.06em" }}>{visible.length} shown</span>
        </div>
        {loading ? (
          <div className="text-center py-5"><CircularProgress sx={{ color: "var(--accent)" }} /></div>
        ) : visible.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-center" style={{ color: "var(--ink-soft)", padding: "56px 16px", border: "1px dashed var(--hair)", borderRadius: 16 }}>
            <div className="display" style={{ fontSize: 30, color: "var(--ink)" }}>{filter === "done" ? "Nothing finished yet" : "A clean slate"}</div>
            <p style={{ marginTop: 8 }}>{filter === "done" ? "Completed tasks will collect here." : "Capture the first thing on your mind."}</p>
            <Button variant="contained" onClick={() => { setEditing(null); setFormOpen(true); }} sx={{ mt: 1.5 }}>New task</Button>
          </motion.div>
        ) : (
          <div className="row g-3">
            <AnimatePresence mode="popLayout">
              {visible.map((task) => (
                <div className="col-12 col-md-6 col-xl-4" key={task.id}>
                  <TaskCard task={task} onToggle={handleToggle} onEdit={(t) => { setEditing(t); setFormOpen(true); }} onDelete={(t) => setToDelete(t)} />
                </div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>
      <footer className="container px-3 px-md-4 pb-5">
        <hr className="rule mb-3" />
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mono" style={{ color: "var(--ink-faint)", fontSize: 12, letterSpacing: "0.04em" }}>
          <span>DoneZo — done &amp; dusted</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
      <TaskFormDialog open={formOpen} initial={editing} onClose={() => { setFormOpen(false); setEditing(null); }} onSubmit={handleSubmit} />
      <Dialog open={Boolean(toDelete)} onClose={() => setToDelete(null)} PaperProps={{ sx: { background: "var(--surface)", border: "1px solid var(--hair)", borderRadius: 4 } }}>
        <div style={{ padding: "22px 24px 0" }}><h2 className="display" style={{ fontSize: 23, margin: 0 }}>Delete this task?</h2></div>
        <DialogContent><DialogContentText sx={{ color: "var(--ink-soft)" }}>&ldquo;{toDelete?.title}&rdquo; will be permanently removed. This can&apos;t be undone.</DialogContentText></DialogContent>
        <DialogActions sx={{ p: "0 24px 22px" }}>
          <Button onClick={() => setToDelete(null)} color="inherit" sx={{ color: "var(--ink-soft)" }}>Keep it</Button>
          <Button onClick={confirmDelete} variant="contained" color="error">Delete</Button>
        </DialogActions>
      </Dialog>
      <Snackbar open={snack.open} autoHideDuration={2600} onClose={() => setSnack((s) => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert severity={snack.severity} variant="filled" onClose={() => setSnack((s) => ({ ...s, open: false }))} sx={{ borderRadius: 2.5, fontWeight: 500, alignItems: "center" }}>{snack.msg}</Alert>
      </Snackbar>
    </main>
  );
}
