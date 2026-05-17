"use client";
import React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Chip,
} from "@mui/material";
import {
  ArrowForward as ArrowForwardIcon,
  CheckCircle as CheckIcon,
  Fingerprint as FingerprintIcon,
  AccountBalance as BankIcon,
  CreditScore as CreditIcon,
  ReceiptLong as ReceiptIcon,
  TrendingUp as TrendingUpIcon,
  Shield as ShieldIcon,
} from "@mui/icons-material";
import Link from "next/link";

const kpiStats = [
  { value: "5L+",      label: "Active Retail Partners", color: "#2563EB", bg: "#EFF6FF" },
  { value: "₹20Cr+",  label: "Daily Transactions",     color: "#059669", bg: "#F0FDF4" },
  { value: "10,000+", label: "PIN Codes Covered",       color: "#7C3AED", bg: "#F5F3FF" },
  { value: "28+",     label: "States Served",           color: "#D97706", bg: "#FFFBEB" },
];

const trustPoints = [
  { label: "RBI Authorised Partner"   },
  { label: "NPCI Certified Platform"  },
  { label: "256-bit SSL Encrypted"    },
  { label: "99.9% Uptime SLA"         },
];

const serviceHighlights = [
  { icon: <FingerprintIcon sx={{ fontSize: 16, color: "#2563EB" }} />, label: "AePS Banking",      bg: "#EFF6FF" },
  { icon: <BankIcon       sx={{ fontSize: 16, color: "#059669" }} />, label: "Money Transfer",    bg: "#F0FDF4" },
  { icon: <CreditIcon     sx={{ fontSize: 16, color: "#7C3AED" }} />, label: "PAN Card Services", bg: "#F5F3FF" },
  { icon: <ReceiptIcon    sx={{ fontSize: 16, color: "#D97706" }} />, label: "Utility Bills",     bg: "#FFFBEB" },
];

const HeroSection = () => {
  return (
    <Box
      component="section"
      aria-label="Hero"
      sx={{
        background: "linear-gradient(150deg, #F8FAFC 0%, #EFF6FF 50%, #F0FDF4 100%)",
        pt: { xs: 8, md: 12 },
        pb: { xs: 8, md: 12 },
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-120px",
          right: "-80px",
          width: "560px",
          height: "560px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          bottom: "-80px",
          left: "-60px",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
          {/* Left column */}
          <Grid item xs={12} md={7}>
            {/* Badge */}
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                bgcolor: "#DBEAFE",
                border: "1px solid #BFDBFE",
                borderRadius: "100px",
                px: 2,
                py: 0.75,
                mb: 3,
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  bgcolor: "#2563EB",
                  flexShrink: 0,
                }}
              />
              <Typography
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "#1D4ED8",
                  letterSpacing: "0.01em",
                }}
              >
                India's Trusted B2B FinTech Platform
              </Typography>
            </Box>

            {/* H1 */}
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: "2.25rem", sm: "2.75rem", md: "3.5rem" },
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#0F172A",
                mb: 2.5,
              }}
            >
              Empowering{" "}
              <Box
                component="span"
                sx={{ color: "#2563EB" }}
              >
                Rural BHARAT
              </Box>
              <br />
              with Digital Finance
            </Typography>

            {/* Subheadline */}
            <Typography
              component="p"
              sx={{
                fontSize: { xs: "1rem", md: "1.125rem" },
                color: "#475569",
                lineHeight: 1.75,
                maxWidth: 540,
                mb: 4,
              }}
            >
              RizeXPay is India's enterprise-grade agent banking network —
              delivering AePS, DMT, Insurance, Utility Payments, and more to
              underserved communities through 5 Lakh+ trusted retail partners.
            </Typography>

            {/* Trust checklist */}
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: { xs: 1.5, md: 2 },
                mb: 5,
              }}
            >
              {trustPoints.map((point) => (
                <Box
                  key={point.label}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.75,
                    fontSize: "0.84rem",
                    fontWeight: 500,
                    color: "#334155",
                  }}
                >
                  <CheckIcon sx={{ fontSize: 16, color: "#10B981", flexShrink: 0 }} />
                  {point.label}
                </Box>
              ))}
            </Box>

            {/* CTA row */}
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center" }}>
              <Button
                component={Link}
                href="/agent"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  bgcolor: "#2563EB",
                  color: "#fff",
                  px: 3.5,
                  py: 1.5,
                  fontSize: "0.9375rem",
                  fontWeight: 700,
                  borderRadius: "9px",
                  boxShadow: "0 4px 16px rgba(37,99,235,0.28)",
                  "&:hover": {
                    bgcolor: "#1D4ED8",
                    boxShadow: "0 8px 24px rgba(37,99,235,0.38)",
                    transform: "translateY(-1px)",
                  },
                  transition: "all 0.2s ease",
                }}
              >
                Become an Agent
              </Button>

              <Button
                component={Link}
                href="/about"
                variant="outlined"
                size="large"
                sx={{
                  color: "#334155",
                  borderColor: "#CBD5E1",
                  px: 3.5,
                  py: 1.5,
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  borderRadius: "9px",
                  bgcolor: "#FFFFFF",
                  "&:hover": {
                    bgcolor: "#F8FAFC",
                    borderColor: "#94A3B8",
                  },
                }}
              >
                Learn More
              </Button>
            </Box>
          </Grid>

          {/* Right column — KPI panel */}
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                bgcolor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: "20px",
                p: { xs: 3, md: 3.5 },
                boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
              }}
            >
              {/* Panel header */}
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
                <Typography
                  sx={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: "#94A3B8",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  Platform At a Glance
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.75,
                    bgcolor: "#F0FDF4",
                    border: "1px solid #BBF7D0",
                    borderRadius: "6px",
                    px: 1.25,
                    py: 0.4,
                  }}
                >
                  <Box
                    aria-hidden="true"
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      bgcolor: "#10B981",
                      animation: "pulse 2s infinite",
                      "@keyframes pulse": {
                        "0%,100%": { opacity: 1 },
                        "50%": { opacity: 0.35 },
                      },
                    }}
                  />
                  <Typography sx={{ fontSize: "0.7rem", fontWeight: 600, color: "#059669" }}>
                    Live
                  </Typography>
                </Box>
              </Box>

              {/* KPI grid */}
              <Grid container spacing={1.5} sx={{ mb: 3 }}>
                {kpiStats.map((stat) => (
                  <Grid item xs={6} key={stat.label}>
                    <Box
                      sx={{
                        bgcolor: stat.bg,
                        border: `1px solid ${stat.color}22`,
                        borderRadius: "12px",
                        p: 2.25,
                        textAlign: "center",
                        transition: "transform 0.15s",
                        "&:hover": { transform: "translateY(-2px)" },
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: { xs: "1.625rem", md: "1.875rem" },
                          fontWeight: 800,
                          color: stat.color,
                          lineHeight: 1.1,
                          letterSpacing: "-0.02em",
                          mb: 0.5,
                        }}
                      >
                        {stat.value}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.74rem",
                          color: "#64748B",
                          lineHeight: 1.35,
                          fontWeight: 500,
                        }}
                      >
                        {stat.label}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              {/* Divider */}
              <Box sx={{ height: "1px", bgcolor: "#F1F5F9", mb: 2.5 }} aria-hidden="true" />

              {/* Services label */}
              <Typography
                sx={{
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  color: "#94A3B8",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  mb: 1.5,
                }}
              >
                Services Available
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {serviceHighlights.map((s) => (
                  <Box
                    key={s.label}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.75,
                      bgcolor: s.bg,
                      border: "1px solid #E2E8F0",
                      borderRadius: "7px",
                      px: 1.25,
                      py: 0.6,
                    }}
                  >
                    {s.icon}
                    <Typography sx={{ fontSize: "0.78rem", color: "#334155", fontWeight: 500 }}>
                      {s.label}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {/* Bottom trust row */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mt: 3,
                  pt: 2.5,
                  borderTop: "1px solid #F1F5F9",
                }}
              >
                <ShieldIcon sx={{ fontSize: 16, color: "#10B981" }} />
                <Typography sx={{ fontSize: "0.76rem", color: "#64748B" }}>
                  RBI Authorised · NPCI Certified · 256-bit Encrypted
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HeroSection;
