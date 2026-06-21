"use client";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogActions, TextField, Button, ToggleButton, ToggleButtonGroup, Box, Typography } from "@mui/material";
import { PRIORITY } from "./priority";
const EMPTY = { title: "", description: "", priority: "medium" };
export default function TaskFormDialog({ open, initial, onClose, onSubmit }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const editing = Boolean(initial && initial.id);
  useEffect(() => {
    if (open) {
      setForm(initial ? { title: initial.title, description: initial.description, priority: initial.priority } : EMPTY);
      setError("");
    }
  }, [open, initial]);
  const submit = () => {
    if (!form.title.trim()) { setError("Give the task a title"); return; }
    onSubmit(form, editing ? initial.id : null);
  };
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" PaperProps={{ sx: { background: "var(--surface)", border: "1px solid var(--hair)", borderRadius: 4, boxShadow: "0 40px 80px -40px rgba(28,26,22,0.5)" } }}>
      <div style={{ padding: "22px 24px 4px" }}>
        <div className="eyebrow" style={{ color: "var(--ink-soft)" }}>{editing ? "Edit" : "Capture"}</div>
        <h2 className="display" style={{ fontSize: 27, margin: "6px 0 0" }}>{editing ? "Edit task" : "New task"}</h2>
      </div>
      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2.25, pt: 2 }}>
        <TextField autoFocus label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); submit(); } }} error={Boolean(error)} helperText={error} fullWidth />
        <TextField label="Description" placeholder="Optional details…" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} multiline minRows={3} fullWidth />
        <Box>
          <Typography className="mono" sx={{ color: "var(--ink-soft)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", mb: 1 }}>Priority</Typography>
          <ToggleButtonGroup exclusive value={form.priority} onChange={(_e, v) => v && setForm({ ...form, priority: v })} fullWidth aria-label="Task priority">
            {Object.entries(PRIORITY).map(([key, p]) => (
              <ToggleButton key={key} value={key} aria-label={p.label} sx={{ textTransform: "none", fontWeight: 600, py: 1, borderColor: "var(--hair)", color: "var(--ink-soft)", "&.Mui-selected": { color: p.color, background: p.bg, borderColor: p.color, "&:hover": { background: p.bg } } }}>{p.label}</ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: "8px 24px 22px" }}>
        <Button onClick={onClose} color="inherit" sx={{ color: "var(--ink-soft)" }}>Cancel</Button>
        <Button onClick={submit} variant="contained">{editing ? "Save changes" : "Add task"}</Button>
      </DialogActions>
    </Dialog>
  );
}
