"use client";
import { motion } from "framer-motion";
import { Checkbox, IconButton, Tooltip, Typography } from "@mui/material";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import RadioButtonUncheckedRoundedIcon from "@mui/icons-material/RadioButtonUncheckedRounded";
import { PRIORITY } from "./priority";
export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const p = PRIORITY[task.priority] || PRIORITY.medium;
  return (
    <motion.div layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ type: "spring", stiffness: 320, damping: 30 }} whileHover={{ y: -3 }} style={{ height: "100%" }}>
      <div style={{ position: "relative", height: "100%", padding: "18px 18px 16px 22px", borderRadius: 14, background: "var(--card)", border: "1px solid var(--hair)", boxShadow: "0 1px 0 rgba(28,26,22,0.04)", overflow: "hidden", transition: "box-shadow .25s, border-color .25s" }}
        onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 14px 30px -18px rgba(28,26,22,0.45)"; e.currentTarget.style.borderColor = "rgba(28,26,22,0.2)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 1px 0 rgba(28,26,22,0.04)"; e.currentTarget.style.borderColor = "var(--hair)"; }}>
        <span style={{ position: "absolute", left: 0, top: 14, bottom: 14, width: 3, borderRadius: 999, background: p.color, opacity: task.completed ? 0.35 : 1 }} />
        <div className="d-flex align-items-start gap-2" style={{ minWidth: 0 }}>
          <Checkbox checked={task.completed} onChange={() => onToggle(task)} inputProps={{ "aria-label": task.completed ? "Mark active" : "Mark done" }} icon={<RadioButtonUncheckedRoundedIcon />} checkedIcon={<CheckRoundedIcon />} sx={{ p: 0.25, mt: "-2px", color: "rgba(28,26,22,0.3)", "&.Mui-checked": { color: "var(--accent)" } }} />
          <div style={{ minWidth: 0, flex: 1 }}>
            <Typography className={task.completed ? "completed-title" : ""} sx={{ fontWeight: 600, fontSize: 16, lineHeight: 1.32, color: "var(--ink)", wordBreak: "break-word" }}>{task.title}</Typography>
            {task.description && (<Typography sx={{ color: "var(--ink-soft)", fontSize: 13.5, mt: 0.5, lineHeight: 1.45, wordBreak: "break-word" }}>{task.description}</Typography>)}
          </div>
        </div>
        <div className="d-flex align-items-center justify-content-between mt-3">
          <span className="mono" style={{ fontSize: 10.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: p.color, background: p.bg, padding: "4px 9px", borderRadius: 6 }}>{p.label}</span>
          <div className="d-flex gap-1">
            <Tooltip title="Edit" arrow><IconButton size="small" onClick={() => onEdit(task)} aria-label="Edit task" sx={{ color: "var(--ink-soft)", "&:hover": { color: "var(--ink)" } }}><EditRoundedIcon sx={{ fontSize: 18 }} /></IconButton></Tooltip>
            <Tooltip title="Delete" arrow><IconButton size="small" onClick={() => onDelete(task)} aria-label="Delete task" sx={{ color: "var(--ink-soft)", "&:hover": { color: "var(--accent)" } }}><DeleteOutlineRoundedIcon sx={{ fontSize: 18 }} /></IconButton></Tooltip>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
