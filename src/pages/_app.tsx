import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import MainLayout from "@/layout/mailLayout";

const enterpriseTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#2563EB",
      light: "#3B82F6",
      dark: "#1D4ED8",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#0A1628",
      light: "#1E3A5F",
      dark: "#060D1A",
      contrastText: "#FFFFFF",
    },
    success: {
      main: "#10B981",
      dark: "#059669",
    },
    background: {
      default: "#F8FAFC",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#0F172A",
      secondary: "#64748B",
    },
    divider: "#E2E8F0",
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    h1: { fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.15 },
    h2: { fontWeight: 700, letterSpacing: "-0.02em",  lineHeight: 1.2  },
    h3: { fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1.25 },
    h4: { fontWeight: 600, letterSpacing: "-0.01em",  lineHeight: 1.3  },
    h5: { fontWeight: 600, lineHeight: 1.4 },
    h6: { fontWeight: 600, lineHeight: 1.5 },
    body1: { lineHeight: 1.7 },
    body2: { lineHeight: 1.65 },
    button: { fontWeight: 600, textTransform: "none", letterSpacing: "0.01em" },
  },
  shape: { borderRadius: 10 },
  shadows: [
    "none",
    "0 1px 3px rgba(0,0,0,0.06)",
    "0 2px 6px rgba(0,0,0,0.07)",
    "0 4px 12px rgba(0,0,0,0.07)",
    "0 6px 16px rgba(0,0,0,0.08)",
    "0 8px 24px rgba(0,0,0,0.08)",
    "0 10px 30px rgba(0,0,0,0.09)",
    "0 12px 36px rgba(0,0,0,0.09)",
    "0 16px 44px rgba(0,0,0,0.10)",
    "0 20px 48px rgba(0,0,0,0.10)",
    "0 24px 56px rgba(0,0,0,0.11)",
    "0 28px 64px rgba(0,0,0,0.11)",
    "0 32px 72px rgba(0,0,0,0.12)",
    "0 36px 80px rgba(0,0,0,0.12)",
    "0 40px 88px rgba(0,0,0,0.13)",
    "0 44px 96px rgba(0,0,0,0.13)",
    "0 48px 104px rgba(0,0,0,0.14)",
    "0 52px 112px rgba(0,0,0,0.14)",
    "0 56px 120px rgba(0,0,0,0.15)",
    "0 60px 128px rgba(0,0,0,0.15)",
    "0 64px 136px rgba(0,0,0,0.16)",
    "0 68px 144px rgba(0,0,0,0.16)",
    "0 72px 152px rgba(0,0,0,0.17)",
    "0 76px 160px rgba(0,0,0,0.17)",
    "0 80px 168px rgba(0,0,0,0.18)",
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          paddingTop: 10,
          paddingBottom: 10,
          paddingLeft: 22,
          paddingRight: 22,
          fontWeight: 600,
          fontSize: "0.9375rem",
          boxShadow: "none",
          "&:hover": { boxShadow: "none" },
        },
        containedPrimary: {
          background: "#2563EB",
          "&:hover": { background: "#1D4ED8" },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: "1px solid #E2E8F0",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 6 },
      },
    },
  },
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider theme={enterpriseTheme}>
      <CssBaseline />
      <MainLayout>
        <Component {...pageProps} />
      </MainLayout>
    </ThemeProvider>
  );
}
