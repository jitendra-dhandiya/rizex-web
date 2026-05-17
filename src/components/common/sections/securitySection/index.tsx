import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
} from "@mui/material";
import {
  Shield as ShieldIcon,
  Lock as LockIcon,
  VerifiedUser as VerifiedIcon,
  Policy as PolicyIcon,
  GppGood as GppIcon,
  AccountBalance as RbiIcon,
} from "@mui/icons-material";

const certifications = [
  {
    icon: <RbiIcon sx={{ fontSize: 28, color: "#2563EB" }} />,
    title: "RBI Authorised",
    desc: "Operating under Reserve Bank of India guidelines for business correspondents and payment aggregators.",
  },
  {
    icon: <VerifiedIcon sx={{ fontSize: 28, color: "#059669" }} />,
    title: "NPCI Certified",
    desc: "Integrated with National Payments Corporation of India infrastructure for AePS, BBPS, and UPI services.",
  },
  {
    icon: <LockIcon sx={{ fontSize: 28, color: "#7C3AED" }} />,
    title: "256-bit SSL Encryption",
    desc: "Every API call and data packet is encrypted end-to-end, ensuring zero exposure of customer financial data.",
  },
  {
    icon: <ShieldIcon sx={{ fontSize: 28, color: "#D97706" }} />,
    title: "Multi-Factor Authentication",
    desc: "OTP-based and biometric authentication layers protect every transaction against unauthorized access.",
  },
  {
    icon: <GppIcon sx={{ fontSize: 28, color: "#DB2777" }} />,
    title: "Fraud Detection Engine",
    desc: "Real-time ML-powered anomaly detection flags and blocks suspicious patterns before they impact agents or customers.",
  },
  {
    icon: <PolicyIcon sx={{ fontSize: 28, color: "#0891B2" }} />,
    title: "Regulatory Compliance",
    desc: "KYC/AML compliant processes with full audit trails, helping you operate with complete regulatory confidence.",
  },
];

const SecuritySection = () => {
  return (
    <Box
      component="section"
      aria-labelledby="security-heading"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "#F8FAFC",
        borderTop: "1px solid #E2E8F0",
        borderBottom: "1px solid #E2E8F0",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 6, md: 10 }} alignItems="center">
          {/* Left header */}
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                position: "sticky",
                top: 100,
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "#2563EB",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  mb: 1.5,
                }}
              >
                Security & Compliance
              </Typography>
              <Typography
                id="security-heading"
                component="h2"
                sx={{
                  fontSize: { xs: "1.75rem", md: "2.25rem" },
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "#0F172A",
                  mb: 2.5,
                  lineHeight: 1.2,
                }}
              >
                Enterprise-Grade Security. Regulatory Trust.
              </Typography>
              <Typography
                sx={{
                  fontSize: "1rem",
                  color: "#64748B",
                  lineHeight: 1.75,
                  mb: 3,
                }}
              >
                RizeXPay is built on a compliance-first foundation. Every layer
                of our platform — from API to agent interface — is secured,
                audited, and aligned with NPCI, RBI, and IRDAI standards.
              </Typography>

              {/* Trust badge */}
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1.5,
                  bgcolor: "#F0FDF4",
                  border: "1px solid #BBF7D0",
                  borderRadius: "8px",
                  px: 2,
                  py: 1.25,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: "#10B981",
                    flexShrink: 0,
                    animation: "pulse 2s infinite",
                    "@keyframes pulse": {
                      "0%,100%": { opacity: 1 },
                      "50%": { opacity: 0.4 },
                    },
                  }}
                />
                <Typography
                  sx={{
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: "#059669",
                  }}
                >
                  All systems operational · 99.9% uptime
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Right — certification cards */}
          <Grid item xs={12} md={8}>
            <Grid container spacing={2}>
              {certifications.map((c) => (
                <Grid item xs={12} sm={6} key={c.title}>
                  <Box
                    sx={{
                      bgcolor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: "12px",
                      p: 3,
                      display: "flex",
                      flexDirection: "column",
                      gap: 1.5,
                      transition: "box-shadow 0.2s ease",
                      "&:hover": {
                        boxShadow: "0 8px 24px rgba(0,0,0,0.07)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        bgcolor: "#F8FAFC",
                        border: "1px solid #E2E8F0",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {c.icon}
                    </Box>
                    <Typography
                      component="h3"
                      sx={{
                        fontSize: "0.9375rem",
                        fontWeight: 600,
                        color: "#0F172A",
                        lineHeight: 1.3,
                      }}
                    >
                      {c.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.84rem",
                        color: "#64748B",
                        lineHeight: 1.65,
                      }}
                    >
                      {c.desc}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default SecuritySection;
