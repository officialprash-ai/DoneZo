import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import ThemeRegistry from "./ThemeRegistry";
export const metadata = {
  title: "DoneZo — done & dusted",
  description: "A considered task manager. Capture, prioritise, and clear your work in a calm, editorial workspace.",
};
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#ece5d6" };
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Hanken+Grotesk:wght@400;500;600;700&family=Spline+Sans+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body><ThemeRegistry>{children}</ThemeRegistry></body>
    </html>
  );
}
