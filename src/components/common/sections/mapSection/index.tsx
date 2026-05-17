import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
} from "@mui/material";

const metrics = [
  {
    value: "5L+",
    label: "Active Retail Partners",
    description: "Agents across India",
    color: "#2563EB",
    bg: "#EFF6FF",
    border: "#BFDBFE",
  },
  {
    value: "₹20Cr+",
    label: "Daily Transaction Volume",
    description: "Processed securely",
    color: "#059669",
    bg: "#F0FDF4",
    border: "#BBF7D0",
  },
  {
    value: "10,000+",
    label: "PIN Codes Covered",
    description: "Reaching the last mile",
    color: "#7C3AED",
    bg: "#F5F3FF",
    border: "#DDD6FE",
  },
  {
    value: "10L+",
    label: "Transactions Per Day",
    description: "Across all services",
    color: "#D97706",
    bg: "#FFFBEB",
    border: "#FDE68A",
  },
];

const MapSectionCard = () => {
  return (
    <Box
      component="section"
      aria-labelledby="metrics-heading"
      sx={{
        py: { xs: 8, md: 11 },
        bgcolor: "#FFFFFF",
        borderTop: "1px solid #E2E8F0",
        borderBottom: "1px solid #E2E8F0",
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}>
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
            Platform Scale
          </Typography>
          <Typography
            id="metrics-heading"
            component="h2"
            sx={{
              fontSize: { xs: "1.75rem", md: "2.25rem" },
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#0F172A",
              mb: 2,
            }}
          >
            Empowering Financial Inclusion at Scale
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: "1rem", md: "1.0625rem" },
              color: "#64748B",
              maxWidth: 520,
              mx: "auto",
              lineHeight: 1.7,
            }}
          >
            Building India's largest agent banking network — making financial
            services accessible to every citizen, everywhere.
          </Typography>
        </Box>

        {/* Metrics grid */}
        <Grid container spacing={2.5}>
          {metrics.map((m) => (
            <Grid item xs={6} md={3} key={m.label}>
              <Box
                sx={{
                  bgcolor: m.bg,
                  border: `1px solid ${m.border}`,
                  borderRadius: "14px",
                  p: { xs: 2.5, md: 3.5 },
                  textAlign: "center",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: "2rem", md: "2.75rem" },
                    fontWeight: 800,
                    color: m.color,
                    lineHeight: 1.1,
                    letterSpacing: "-0.03em",
                    mb: 0.75,
                  }}
                >
                  {m.value}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "#0F172A",
                    mb: 0.4,
                    lineHeight: 1.3,
                  }}
                >
                  {m.label}
                </Typography>
                <Typography
                  sx={{ fontSize: "0.775rem", color: "#64748B", lineHeight: 1.4 }}
                >
                  {m.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default MapSectionCard;
