"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TextField, Button, Snackbar, Alert } from "@mui/material";
import Navbar from "../../components/Navbar";
import TaskService, { getApiBase } from "../../lib/api";
const ease = [0.22, 1, 0.36, 1];
export default function SettingsPage() {
  const [apiUrl, setApiUrl] = useState("");
  const [snack, setSnack] = useState({ open: false, msg: "", severity: "success" });
  const [busy, setBusy] = useState(false);
  const notify = (msg, severity = "success") => setSnack({ open: true, msg, severity });
  useEffect(() => { setApiUrl(getApiBase()); }, []);
  const saveUrl = () => { const v = apiUrl.trim(); if (!v) return notify("Address can't be empty", "error"); window.localStorage.setItem("donezo_api_url", v); notify("Connection saved"); };
  const resetUrl = () => { window.localStorage.removeItem("donezo_api_url"); setApiUrl(getApiBase()); notify("Reset to default"); };
  const clearCompleted = async () => {
    try { setBusy(true); const tasks = await TaskService.getAll(); const done = tasks.filter((t) => t.completed); await Promise.all(done.map((t) => TaskService.remove(t.id))); notify(`Cleared ${done.length} completed task${done.length === 1 ? "" : "s"}`); }
    catch { notify("Could not clear tasks", "error"); }
    finally { setBusy(false); }
  };
  const card = { padding: 26, borderRadius: 16, background: "var(--card)", border: "1px solid var(--hair)" };
  return (
    <main>
      <Navbar />
      <div className="container px-3 px-md-4 py-5" style={{ maxWidth: 760 }}>
        <p className="eyebrow mb-3">Settings</p>
        <h1 className="display" style={{ fontSize: "clamp(2.1rem, 5vw, 3.2rem)", margin: 0 }}>Tune your workspace</h1>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ ease }} className="mt-4">
          <div style={card}>
            <h3 className="mono" style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--ink-soft)", marginTop: 0, marginBottom: 6 }}>Connection</h3>
            <p style={{ color: "var(--ink-soft)", fontSize: 14.5, marginTop: 0 }}>Where DoneZo reads and writes your tasks. Point it at another address if you&apos;re running it elsewhere. Saved in this browser only.</p>
            <TextField fullWidth label="Server address" value={apiUrl} onChange={(e) => setApiUrl(e.target.value)} sx={{ mt: 1 }} />
            <div className="d-flex gap-2 mt-3">
              <Button variant="contained" onClick={saveUrl}>Save</Button>
              <Button onClick={resetUrl} color="inherit" sx={{ color: "var(--ink-soft)" }}>Reset to default</Button>
            </div>
          </div>
          <div style={{ ...card, marginTop: 20 }}>
            <h3 className="mono" style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--ink-soft)", marginTop: 0, marginBottom: 6 }}>Maintenance</h3>
            <p style={{ color: "var(--ink-soft)", fontSize: 14.5, marginTop: 0 }}>Permanently delete every task you&apos;ve already completed. This can&apos;t be undone.</p>
            <Button variant="outlined" color="error" onClick={clearCompleted} disabled={busy}>{busy ? "Clearing…" : "Clear completed tasks"}</Button>
          </div>
        </motion.div>
      </div>
      <Snackbar open={snack.open} autoHideDuration={2600} onClose={() => setSnack((s) => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert severity={snack.severity} variant="filled" onClose={() => setSnack((s) => ({ ...s, open: false }))} sx={{ borderRadius: 2.5, fontWeight: 500 }}>{snack.msg}</Alert>
      </Snackbar>
    </main>
  );
}
