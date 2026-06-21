"use client";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CircularProgress } from "@mui/material";
import Navbar from "../../components/Navbar";
import { PRIORITY } from "../../components/priority";
import TaskService from "../../lib/api";
const ease = [0.22, 1, 0.36, 1];
function StatCell({ label, value, accent, last }) {
  return (
    <div style={{ padding: "20px 22px", borderRight: last ? "none" : "1px solid var(--hair)" }}>
      <div className="mono" style={{ color: "var(--ink-soft)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em" }}>{label}</div>
      <div className="display" style={{ fontSize: 46, lineHeight: 1.05, marginTop: 6, color: accent || "var(--ink)" }}>{value}</div>
    </div>
  );
}
export default function StatsPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => { (async () => { try { setTasks(await TaskService.getAll()); } catch { setError(true); } finally { setLoading(false); } })(); }, []);
  const s = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.completed).length;
    const byPriority = { high: 0, medium: 0, low: 0 };
    tasks.forEach((t) => { byPriority[t.priority] = (byPriority[t.priority] || 0) + 1; });
    return { total, done, active: total - done, pct: total ? Math.round((done / total) * 100) : 0, byPriority };
  }, [tasks]);
  return (
    <main>
      <Navbar />
      <div className="container px-3 px-md-4 py-5">
        <p className="eyebrow mb-3">Overview</p>
        <h1 className="display" style={{ fontSize: "clamp(2.1rem, 5vw, 3.2rem)", margin: 0 }}>Your progress at a glance</h1>
        {loading ? (
          <div className="text-center py-5"><CircularProgress sx={{ color: "var(--accent)" }} /></div>
        ) : error ? (
          <p style={{ color: "var(--accent)", marginTop: 24 }}>Couldn&apos;t reach your tasks. Is the server running?</p>
        ) : (
          <>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ ease }} className="row g-0 mt-4" style={{ border: "1px solid var(--hair)", borderRadius: 16, background: "var(--card)", overflow: "hidden" }}>
              <div className="col-6 col-lg-3" style={{ borderBottom: "1px solid var(--hair)" }}><StatCell label="Total" value={s.total} /></div>
              <div className="col-6 col-lg-3" style={{ borderBottom: "1px solid var(--hair)" }}><StatCell label="Completed" value={s.done} accent="var(--sage)" last /></div>
              <div className="col-6 col-lg-3"><StatCell label="Active" value={s.active} accent="var(--ochre)" /></div>
              <div className="col-6 col-lg-3"><StatCell label="Done rate" value={`${s.pct}%`} accent="var(--accent)" last /></div>
            </motion.div>
            <div className="row g-3 mt-1">
              <div className="col-12 col-lg-7">
                <div style={{ marginTop: 12, padding: 24, borderRadius: 16, background: "var(--card)", border: "1px solid var(--hair)" }}>
                  <div className="d-flex justify-content-between align-items-baseline mb-3">
                    <span className="mono" style={{ color: "var(--ink-soft)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em" }}>Completion</span>
                    <span className="display" style={{ fontSize: 22 }}>{s.pct}%</span>
                  </div>
                  <div style={{ height: 10, background: "rgba(28,26,22,0.08)", borderRadius: 999, overflow: "hidden" }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${s.pct}%` }} transition={{ duration: 0.8, ease }} style={{ height: "100%", background: "var(--accent)" }} />
                  </div>
                  <p style={{ color: "var(--ink-soft)", fontSize: 14, marginTop: 14, marginBottom: 0 }}>{s.total === 0 ? "No tasks yet — add a few to see your numbers fill in." : `${s.done} of ${s.total} tasks complete. Keep going.`}</p>
                </div>
              </div>
              <div className="col-12 col-lg-5">
                <div style={{ marginTop: 12, padding: 24, borderRadius: 16, background: "var(--card)", border: "1px solid var(--hair)" }}>
                  <h3 className="mono" style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--ink-soft)", margin: "0 0 16px" }}>By priority</h3>
                  {Object.entries(PRIORITY).map(([key, p]) => {
                    const count = s.byPriority[key] || 0;
                    const pctP = s.total ? Math.round((count / s.total) * 100) : 0;
                    return (
                      <div key={key} className="mb-3">
                        <div className="d-flex justify-content-between mono" style={{ fontSize: 12.5, marginBottom: 6 }}>
                          <span style={{ color: p.color, fontWeight: 600 }}>{p.label}</span>
                          <span style={{ color: "var(--ink-soft)" }}>{count} · {pctP}%</span>
                        </div>
                        <div style={{ height: 7, background: "rgba(28,26,22,0.07)", borderRadius: 999, overflow: "hidden" }}>
                          <motion.div initial={{ width: 0 }} animate={{ width: `${pctP}%` }} transition={{ duration: 0.7, ease }} style={{ height: "100%", background: p.color }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
