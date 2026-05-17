import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
} from "@mui/material";
import {
  Fingerprint as FingerprintIcon,
  AttachMoney as DmtIcon,
  LocalAtm as AtmIcon,
  CreditCard as PanIcon,
  HealthAndSafety as InsuranceIcon,
  Bolt as UtilityIcon,
  Flight as TravelIcon,
  ArrowForward as ArrowIcon,
} from "@mui/icons-material";
import Link from "next/link";

const services = [
  {
    icon: <FingerprintIcon sx={{ fontSize: 28 }} />,
    color: "#2563EB",
    bg: "#EFF6FF",
    border: "#BFDBFE",
    title: "AePS (Aadhaar Banking)",
    desc: "Enable biometric-based cash withdrawals, balance enquiry, and mini statements directly from customers' bank accounts using Aadhaar authentication.",
    tag: "NPCI Certified",
    href: "/services/aeps",
  },
  {
    icon: <DmtIcon sx={{ fontSize: 28 }} />,
    color: "#059669",
    bg: "#F0FDF4",
    border: "#BBF7D0",
    title: "DMT (Money Transfer)",
    desc: "Facilitate instant domestic money transfers to any bank account across India with real-time confirmation and competitive per-transaction earnings.",
    tag: "Instant Transfer",
    href: "/services/dmt",
  },
  {
    icon: <AtmIcon sx={{ fontSize: 28 }} />,
    color: "#7C3AED",
    bg: "#F5F3FF",
    border: "#DDD6FE",
    title: "Micro ATM",
    desc: "Offer card-based cash withdrawal and balance enquiry services at your outlet — expanding banking reach to customers without physical ATM access.",
    tag: "Debit Card Enabled",
    href: "/services/m-atm",
  },
  {
    icon: <PanIcon sx={{ fontSize: 28 }} />,
    color: "#D97706",
    bg: "#FFFBEB",
    border: "#FDE68A",
    title: "PAN Card Services",
    desc: "Provide NSDL-authorised PAN card application and correction services. A high-demand service with consistent, year-round footfall.",
    tag: "NSDL Authorised",
    href: "/services/pan-card",
  },
  {
    icon: <InsuranceIcon sx={{ fontSize: 28 }} />,
    color: "#DB2777",
    bg: "#FDF2F8",
    border: "#FBCFE8",
    title: "Insurance",
    desc: "Offer life, health, and general insurance products from top IRDAI-regulated providers. Help communities protect what matters most.",
    tag: "IRDAI Regulated",
    href: "/services/insurance",
  },
  {
    icon: <UtilityIcon sx={{ fontSize: 28 }} />,
    color: "#0891B2",
    bg: "#ECFEFF",
    border: "#A5F3FC",
    title: "Utility Bill Payments",
    desc: "Enable electricity, water, gas, and broadband bill payments through BBPS — one of the highest-volume daily services for agent outlets.",
    tag: "BBPS Integrated",
    href: "/services/utility-bills",
  },
  {
    icon: <TravelIcon sx={{ fontSize: 28 }} />,
    color: "#EA580C",
    bg: "#FFF7ED",
    border: "#FED7AA",
    title: "Travel Services",
    desc: "Book bus, train, and flight tickets for customers. Add a high-value travel desk to your outlet with real-time availability and instant confirmation.",
    tag: "Multi-Mode Booking",
    href: "/services/travel",
  },
];

const ServicesGrid = () => {
  return (
    <Box
      component="section"
      aria-labelledby="services-heading"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "#FFFFFF",
        borderTop: "1px solid #E2E8F0",
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "flex-end" },
            mb: { xs: 6, md: 8 },
            gap: 2,
          }}
        >
          <Box>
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
              Our Services
            </Typography>
            <Typography
              id="services-heading"
              component="h2"
              sx={{
                fontSize: { xs: "1.75rem", md: "2.25rem" },
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#0F172A",
                maxWidth: 480,
                lineHeight: 1.2,
              }}
            >
              A Complete Financial Services Portfolio
            </Typography>
          </Box>
          <Typography
            sx={{
              fontSize: "0.9375rem",
              color: "#64748B",
              maxWidth: 360,
              lineHeight: 1.7,
            }}
          >
            Every service is integrated, regulated, and designed to generate
            consistent revenue for your agent outlet.
          </Typography>
        </Box>

        {/* Cards */}
        <Grid container spacing={2.5}>
          {services.map((s) => (
            <Grid item xs={12} sm={6} lg={4} key={s.title}>
              <Box
                component={Link}
                href={s.href}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  bgcolor: "#FAFAFA",
                  border: "1px solid #E2E8F0",
                  borderRadius: "12px",
                  p: 3,
                  height: "100%",
                  textDecoration: "none",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 32px rgba(0,0,0,0.09)",
                    borderColor: "#CBD5E1",
                    bgcolor: "#FFFFFF",
                  },
                }}
              >
                {/* Icon + tag row */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    mb: 2.5,
                  }}
                >
                  <Box
                    aria-hidden="true"
                    sx={{
                      width: 52,
                      height: 52,
                      bgcolor: s.bg,
                      border: `1px solid ${s.border}`,
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: s.color,
                    }}
                  >
                    {s.icon}
                  </Box>
                  <Box
                    sx={{
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      color: s.color,
                      bgcolor: s.bg,
                      border: `1px solid ${s.border}`,
                      borderRadius: "4px",
                      px: 1,
                      py: 0.35,
                      letterSpacing: "0.02em",
                    }}
                  >
                    {s.tag}
                  </Box>
                </Box>

                <Typography
                  component="h3"
                  sx={{
                    fontSize: "0.9375rem",
                    fontWeight: 600,
                    color: "#0F172A",
                    mb: 1,
                    lineHeight: 1.35,
                  }}
                >
                  {s.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.84rem",
                    color: "#64748B",
                    lineHeight: 1.65,
                    flexGrow: 1,
                    mb: 2.5,
                  }}
                >
                  {s.desc}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    fontSize: "0.84rem",
                    fontWeight: 600,
                    color: s.color,
                  }}
                >
                  Learn more <ArrowIcon sx={{ fontSize: 16 }} />
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default ServicesGrid;
