"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@mui/material";
import Navbar from "../../components/Navbar";
const ease = [0.22, 1, 0.36, 1];
const PRINCIPLES = [
  { no: "01", title: "Capture without friction", body: "Adding a task is a single keystroke away — no forms to wade through, no page to leave." },
  { no: "02", title: "Clarity over clutter", body: "Priority is colour-coded and quiet. The list sorts itself so the urgent rises and the done settles." },
  { no: "03", title: "Honest feedback", body: "Every action confirms itself. You always know the list reflects reality." },
  { no: "04", title: "Calm by default", body: "Warm paper, considered type, generous space. A workspace that lowers the temperature." },
];
export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <div className="container px-3 px-md-4 py-5">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
          <p className="eyebrow mb-3">About</p>
          <h1 className="display" style={{ fontSize: "clamp(2.2rem, 5.5vw, 3.6rem)", lineHeight: 1.02, margin: 0, maxWidth: 820 }}>A to-do list you actually want to open.</h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 18, maxWidth: 600, marginTop: 20, lineHeight: 1.5 }}>DoneZo is a small, deliberate task manager. It does the few things a list should do — and does them with care. No noise, no nagging, no clever features you&apos;ll never use.</p>
        </motion.div>
        <hr className="rule" style={{ margin: "40px 0 8px" }} />
        <div className="row g-0" style={{ border: "1px solid var(--hair)", borderRadius: 16, overflow: "hidden", background: "var(--card)" }}>
          {PRINCIPLES.map((p, i) => (
            <div className="col-12 col-md-6" key={p.no}>
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i, ease }} style={{ padding: "26px 26px", height: "100%", borderRight: i % 2 === 0 ? "1px solid var(--hair)" : "none", borderBottom: i < 2 ? "1px solid var(--hair)" : "none" }}>
                <span className="mono" style={{ color: "var(--accent)", fontSize: 13, fontWeight: 600 }}>{p.no}</span>
                <h3 className="display" style={{ fontSize: 21, margin: "10px 0 8px" }}>{p.title}</h3>
                <p style={{ color: "var(--ink-soft)", fontSize: 14.5, margin: 0, lineHeight: 1.5 }}>{p.body}</p>
              </motion.div>
            </div>
          ))}
        </div>
        <div className="d-flex flex-wrap align-items-center gap-3 mt-5">
          <Button component={Link} href="/" variant="contained">Open your tasks</Button>
          <Button component={Link} href="/stats" variant="outlined" color="inherit">See your stats</Button>
        </div>
      </div>
    </main>
  );
}
