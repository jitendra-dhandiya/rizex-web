import React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
} from "@mui/material";
import {
  ArrowForward as ArrowForwardIcon,
  CheckCircle as CheckIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  LocationOn as LocationIcon,
} from "@mui/icons-material";
import Link from "next/link";

const benefits = [
  "Zero joining fee for agent partners",
  "Same-day activation and onboarding",
  "Dedicated relationship manager assigned",
  "Real-time transaction dashboard access",
];

const CTASection = () => {
  return (
    <Box
      component="section"
      aria-labelledby="cta-heading"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "#F8FAFC",
        borderTop: "1px solid #E2E8F0",
      }}
    >
      <Container maxWidth="lg">
        {/* Top CTA banner */}
        <Box
          sx={{
            bgcolor: "#0F172A",
            borderRadius: "20px",
            p: { xs: 4, md: 6 },
            mb: 4,
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: "-60px",
              right: "-60px",
              width: "300px",
              height: "300px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)",
              pointerEvents: "none",
            },
            "&::after": {
              content: '""',
              position: "absolute",
              bottom: "-80px",
              left: "30%",
              width: "400px",
              height: "400px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)",
              pointerEvents: "none",
            },
          }}
        >
          <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center" sx={{ position: "relative", zIndex: 1 }}>
            <Grid item xs={12} md={7}>
              <Typography
                sx={{
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: "#60A5FA",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  mb: 1.5,
                }}
              >
                Start Today
              </Typography>
              <Typography
                id="cta-heading"
                component="h2"
                sx={{
                  fontSize: { xs: "1.75rem", md: "2.5rem" },
                  fontWeight: 800,
                  color: "#FFFFFF",
                  letterSpacing: "-0.025em",
                  lineHeight: 1.15,
                  mb: 3,
                }}
              >
                Ready to Grow Your Business with RizeXPay?
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25, mb: 4 }}>
                {benefits.map((b) => (
                  <Box key={b} sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                    <CheckIcon sx={{ fontSize: 17, color: "#34D399", flexShrink: 0 }} />
                    <Typography sx={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>
                      {b}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                <Button
                  component={Link}
                  href="/agent"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    bgcolor: "#2563EB",
                    color: "#fff",
                    fontWeight: 700,
                    px: 3.5,
                    py: 1.5,
                    borderRadius: "9px",
                    fontSize: "0.9375rem",
                    boxShadow: "0 4px 20px rgba(37,99,235,0.4)",
                    "&:hover": {
                      bgcolor: "#1D4ED8",
                      transform: "translateY(-1px)",
                      boxShadow: "0 8px 28px rgba(37,99,235,0.45)",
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
                    color: "rgba(255,255,255,0.85)",
                    borderColor: "rgba(255,255,255,0.25)",
                    px: 3.5,
                    py: 1.5,
                    borderRadius: "9px",
                    fontSize: "0.9375rem",
                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.08)",
                      borderColor: "rgba(255,255,255,0.5)",
                    },
                  }}
                >
                  Learn More
                </Button>
              </Box>
            </Grid>

            {/* Contact info card */}
            <Grid item xs={12} md={5}>
              <Box
                sx={{
                  bgcolor: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "14px",
                  p: 3.5,
                  backdropFilter: "blur(12px)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: "#94A3B8",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    mb: 2.5,
                  }}
                >
                  Contact Our Team
                </Typography>

                {[
                  {
                    icon: <PhoneIcon sx={{ fontSize: 16, color: "#60A5FA" }} />,
                    label: "Phone",
                    values: ["+91 90572 11049", "+91 94623 59939"],
                  },
                  {
                    icon: <EmailIcon sx={{ fontSize: 16, color: "#34D399" }} />,
                    label: "Email",
                    values: ["rizexpaysolutionspvtltd@gmail.com", "hr@rizeXpay.com"],
                  },
                  {
                    icon: <LocationIcon sx={{ fontSize: 16, color: "#FBBF24" }} />,
                    label: "Office",
                    values: [
                      "Back Side Of Railway Station & Dadawari,",
                      "Shree Ram Colony, Nagaur, Rajasthan 341001",
                    ],
                  },
                ].map((item) => (
                  <Box key={item.label} sx={{ display: "flex", gap: 1.5, mb: 2.5 }}>
                    <Box sx={{ mt: "2px", flexShrink: 0 }}>{item.icon}</Box>
                    <Box>
                      <Typography sx={{ fontSize: "0.7rem", fontWeight: 600, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.07em", mb: 0.4 }}>
                        {item.label}
                      </Typography>
                      {item.values.map((v) => (
                        <Typography key={v} sx={{ fontSize: "0.84rem", color: "#CBD5E1", lineHeight: 1.55 }}>
                          {v}
                        </Typography>
                      ))}
                    </Box>
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default CTASection;
