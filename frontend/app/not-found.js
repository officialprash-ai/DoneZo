"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@mui/material";
export default function NotFound() {
  return (
    <main className="d-flex flex-column align-items-center justify-content-center text-center" style={{ minHeight: "100vh", padding: 24 }}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
        <p className="eyebrow mb-2">Error 404</p>
        <h1 className="display" style={{ fontSize: "clamp(3.5rem, 14vw, 7rem)", lineHeight: 0.9, margin: 0 }}>
          Lost the<br /><span style={{ fontStyle: "italic", color: "var(--accent)" }}>thread.</span>
        </h1>
        <p style={{ color: "var(--ink-soft)", fontSize: 17, maxWidth: 380, margin: "18px auto 0" }}>This page wandered off. Let&apos;s get you back to your tasks.</p>
        <Button component={Link} href="/" variant="contained" sx={{ mt: 3 }}>Back to DoneZo</Button>
      </motion.div>
    </main>
  );
}
