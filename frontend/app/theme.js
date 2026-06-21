"use client";
import { createTheme } from "@mui/material/styles";
const theme = createTheme({
  palette: {
    mode: "light",
    background: { default: "#ece5d6", paper: "#fbf8f1" },
    primary: { main: "#c0492a", dark: "#9c351c", contrastText: "#fbf8f1" },
    secondary: { main: "#4f7355" },
    text: { primary: "#1c1a16", secondary: "#6a6356" },
    error: { main: "#a23824" },
    divider: "rgba(28,26,22,0.12)",
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "var(--font-body), system-ui, sans-serif",
    h1: { fontFamily: "var(--font-display), serif", fontWeight: 600, letterSpacing: "-0.02em" },
    h2: { fontFamily: "var(--font-display), serif", fontWeight: 600, letterSpacing: "-0.02em" },
    h3: { fontFamily: "var(--font-display), serif", fontWeight: 600 },
    h4: { fontFamily: "var(--font-display), serif", fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600, letterSpacing: "0.01em" },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 9, paddingInline: 18, boxShadow: "none" },
        containedPrimary: { boxShadow: "none", "&:hover": { backgroundColor: "#9c351c", boxShadow: "none" } },
        outlined: { borderColor: "rgba(28,26,22,0.22)" },
      },
    },
    MuiTextField: { defaultProps: { variant: "filled" } },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(28,26,22,0.04)", borderRadius: 9,
          "&:hover": { backgroundColor: "rgba(28,26,22,0.06)" },
          "&.Mui-focused": { backgroundColor: "rgba(28,26,22,0.06)" },
          "&::before, &::after": { display: "none" },
        },
      },
    },
    MuiTooltip: { styleOverrides: { tooltip: { backgroundColor: "#1c1a16", fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.03em" } } },
  },
});
export default theme;
