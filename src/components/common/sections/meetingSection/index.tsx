import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
} from "@mui/material";
import {
  ArrowForward as ArrowForwardIcon,
  Speed as SpeedIcon,
  Security as SecurityIcon,
  Groups as GroupsIcon,
  Payments as PaymentsIcon,
} from "@mui/icons-material";
import Link from "next/link";

const pillars = [
  {
    icon: <SpeedIcon sx={{ fontSize: 22, color: "#2563EB" }} />,
    title: "Instant Settlement",
    desc: "Real-time transaction processing with T+0 settlement for agent partners.",
    bg: "#EFF6FF",
    border: "#DBEAFE",
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 22, color: "#059669" }} />,
    title: "Bank-Grade Security",
    desc: "End-to-end encryption and multi-factor authentication on every transaction.",
    bg: "#F0FDF4",
    border: "#BBF7D0",
  },
  {
    icon: <GroupsIcon sx={{ fontSize: 22, color: "#7C3AED" }} />,
    title: "Agent-First Network",
    desc: "Empowering local entrepreneurs to deliver financial services to their community.",
    bg: "#F5F3FF",
    border: "#DDD6FE",
  },
  {
    icon: <PaymentsIcon sx={{ fontSize: 22, color: "#D97706" }} />,
    title: "All-in-One Dashboard",
    desc: "One platform to manage AePS, DMT, Insurance, Utility Bills, and more.",
    bg: "#FFFBEB",
    border: "#FDE68A",
  },
];

const FintechMeetingIllustration = () => {
  return (
    <Box
      component="section"
      aria-labelledby="platform-heading"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "#FFFFFF",
        borderTop: "1px solid #E2E8F0",
        borderBottom: "1px solid #E2E8F0",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 6, md: 10 }} alignItems="center">
          {/* Left — copy */}
          <Grid item xs={12} md={5}>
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
              Who We Are
            </Typography>

            <Typography
              id="platform-heading"
              component="h2"
              sx={{
                fontSize: { xs: "1.75rem", md: "2.25rem" },
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                color: "#0F172A",
                mb: 2.5,
              }}
            >
              One-Stop Digital Banking for Every Corner of India
            </Typography>

            <Typography
              sx={{
                fontSize: "1rem",
                color: "#64748B",
                lineHeight: 1.75,
                mb: 3.5,
              }}
            >
              RizeXPay is an enterprise fintech platform bridging the gap between
              traditional banking infrastructure and India's unbanked population.
              Through our network of retail agents, customers in semi-urban and
              rural areas access the same financial services available in cities —
              without visiting a bank branch.
            </Typography>

            <Typography
              sx={{
                fontSize: "1rem",
                color: "#64748B",
                lineHeight: 1.75,
                mb: 4,
              }}
            >
              We partner with businesses, retailers, and entrepreneurs and equip
              them with a compliant, secure, and profitable fintech platform backed
              by NPCI infrastructure.
            </Typography>

            <Button
              component={Link}
              href="/about"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              sx={{
                bgcolor: "#0F172A",
                color: "#fff",
                px: 3,
                py: 1.4,
                borderRadius: "8px",
                fontWeight: 600,
                fontSize: "0.9rem",
                "&:hover": {
                  bgcolor: "#1E293B",
                  transform: "translateY(-1px)",
                  boxShadow: "0 6px 20px rgba(15,23,42,0.25)",
                },
                transition: "all 0.2s ease",
              }}
            >
              About RizeXPay
            </Button>
          </Grid>

          {/* Right — pillars grid */}
          <Grid item xs={12} md={7}>
            <Grid container spacing={2.5}>
              {pillars.map((p) => (
                <Grid item xs={12} sm={6} key={p.title}>
                  <Box
                    sx={{
                      bgcolor: p.bg,
                      border: `1px solid ${p.border}`,
                      borderRadius: "12px",
                      p: 3,
                      height: "100%",
                      transition: "transform 0.2s ease, box-shadow 0.2s ease",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        bgcolor: "#FFFFFF",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2,
                        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                      }}
                    >
                      {p.icon}
                    </Box>
                    <Typography
                      sx={{
                        fontSize: "0.9375rem",
                        fontWeight: 600,
                        color: "#0F172A",
                        mb: 0.75,
                      }}
                    >
                      {p.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.85rem",
                        color: "#64748B",
                        lineHeight: 1.6,
                      }}
                    >
                      {p.desc}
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

export default FintechMeetingIllustration;
