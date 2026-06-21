"use client";
import { motion } from "framer-motion";
const ease = [0.22, 1, 0.36, 1];
export default function Hero({ total, done }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  const active = total - done;
  return (
    <header className="container px-3 px-md-4 pt-5 pb-3">
      <div className="row align-items-end g-4">
        <div className="col-12 col-lg-7">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05, ease }} className="eyebrow mb-3">DoneZo — the work ledger</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.6, ease }} className="display" style={{ fontSize: "clamp(2.6rem, 6.5vw, 4.6rem)", lineHeight: 0.98, margin: 0 }}>
            Get it done,<br /><span style={{ fontStyle: "italic", fontWeight: 500, color: "var(--ink-soft)" }}>one thing at a time.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, ease }} style={{ color: "var(--ink-soft)", fontSize: 17, maxWidth: 480, marginTop: 20 }}>
            A calm place to capture what matters, set what&apos;s urgent, and watch the list shrink.
          </motion.p>
        </div>
        <div className="col-12 col-lg-5">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22, ease }} style={{ borderTop: "2px solid var(--ink)", paddingTop: 16 }}>
            <div className="d-flex justify-content-between align-items-baseline">
              <span className="eyebrow" style={{ color: "var(--ink-soft)" }}>Completion</span>
              <span className="display" style={{ fontSize: 44, lineHeight: 1 }}>{pct}<span style={{ fontSize: 22, color: "var(--ink-soft)" }}>%</span></span>
            </div>
            <div style={{ height: 6, background: "rgba(28,26,22,0.10)", borderRadius: 999, overflow: "hidden", marginTop: 14 }}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.4, duration: 0.8, ease }} style={{ height: "100%", background: "var(--accent)", borderRadius: 999 }} />
            </div>
            <div className="d-flex mono mt-3" style={{ fontSize: 12.5, color: "var(--ink-soft)", gap: 18 }}>
              <span><strong style={{ color: "var(--ink)" }}>{total}</strong> total</span>
              <span><strong style={{ color: "var(--ink)" }}>{active}</strong> active</span>
              <span><strong style={{ color: "var(--ink)" }}>{done}</strong> done</span>
            </div>
          </motion.div>
        </div>
      </div>
      <hr className="rule mt-4 mb-0" />
    </header>
  );
}
