"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, IconButton } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

const LINKS = [
  { href: "/", label: "Tasks" },
  { href: "/stats", label: "Stats" },
  { href: "/about", label: "About" },
  { href: "/settings", label: "Settings" },
];

function Brand() {
  return (
    <Link href="/" className="d-flex align-items-center gap-2" style={{ textDecoration: "none" }}>
      <span aria-hidden style={{ display: "inline-grid", placeItems: "center", width: 30, height: 30, borderRadius: 8, background: "var(--accent)", color: "#fbf8f1", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, lineHeight: 1 }}>D</span>
      <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 21, letterSpacing: "-0.015em", color: "var(--ink)" }}>DoneZo</span>
    </Link>
  );
}

export default function Navbar({ onAdd }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const NavLink = ({ href, label, onClick }) => {
    const active = pathname === href;
    return (
      <Link href={href} onClick={onClick} style={{ textDecoration: "none", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.12em", fontSize: 12, fontWeight: 500, padding: "7px 12px", borderRadius: 7, color: active ? "var(--ink)" : "var(--ink-soft)", background: active ? "rgba(28,26,22,0.06)" : "transparent", transition: "color .2s, background .2s" }}>
        {label}
      </Link>
    );
  };

  return (
    <motion.nav initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="container-fluid px-3 px-md-5 py-3 d-flex align-items-center justify-content-between gap-3"
      style={{ position: "sticky", top: 0, zIndex: 30, background: "rgba(236,229,214,0.82)", backdropFilter: "blur(8px)", borderBottom: "1px solid var(--hair)" }}>
      <Brand />
      <div className="d-none d-md-flex align-items-center gap-1 mx-auto">
        {LINKS.map((l) => (<NavLink key={l.href} {...l} />))}
      </div>
      <div className="d-flex align-items-center gap-2">
        {onAdd ? (
          <Button onClick={onAdd} variant="contained" startIcon={<AddRoundedIcon />} sx={{ flexShrink: 0, display: { xs: "none", sm: "inline-flex" } }}>New task</Button>
        ) : (
          <Button component={Link} href="/" variant="outlined" color="inherit" sx={{ flexShrink: 0, display: { xs: "none", sm: "inline-flex" } }}>Open tasks</Button>
        )}
        <IconButton onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"} sx={{ display: { xs: "inline-flex", md: "none" }, color: "var(--ink)" }}>
          {open ? <CloseRoundedIcon /> : <MenuRoundedIcon />}
        </IconButton>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="d-md-none"
            style={{ position: "absolute", top: "100%", left: 0, right: 0, background: "var(--surface)", borderBottom: "1px solid var(--hair)", padding: "10px 16px 16px", display: "flex", flexDirection: "column", gap: 4 }}>
            {LINKS.map((l) => (<NavLink key={l.href} {...l} onClick={() => setOpen(false)} />))}
            {onAdd && (<Button onClick={() => { setOpen(false); onAdd(); }} variant="contained" startIcon={<AddRoundedIcon />} sx={{ mt: 1, alignSelf: "flex-start" }}>New task</Button>)}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
