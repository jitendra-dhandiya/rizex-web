import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
} from "@mui/material";
import { FormatQuote as QuoteIcon } from "@mui/icons-material";

const testimonials = [
  {
    quote:
      "मैं 2-3 पोर्टल प्रयोग करता था पर RizeXPay की AePS सर्विस सबसे आरामदायक लगी और कमीशन भी अच्छा है। एक रिटेलर को और क्या चाहिए।",
    name: "Umesh Kumar",
    role: "Retail Agent Partner",
    location: "Uttar Pradesh",
    initials: "UK",
    accent: "#2563EB",
  },
  {
    quote:
      "RizeXPay AePS is very easy to use. If there is some issue, customer care is very quick to resolve it. The platform never keeps us waiting.",
    name: "Harpreet Singh",
    role: "Retail Agent Partner",
    location: "Punjab",
    initials: "HS",
    accent: "#059669",
  },
  {
    quote:
      "AePS is a very helpful service. Customers just need to use their fingerprint to withdraw cash. It brings banking directly to our shop.",
    name: "Chanchal Devi",
    role: "Retail Agent Partner",
    location: "Mathura, UP",
    initials: "CD",
    accent: "#7C3AED",
  },
];

const TestimonialCard = ({
  quote,
  name,
  role,
  location,
  initials,
  accent,
}: (typeof testimonials)[0]) => (
  <Box
    sx={{
      bgcolor: "#FFFFFF",
      border: "1px solid #E2E8F0",
      borderRadius: "14px",
      p: { xs: 3, md: 3.5 },
      height: "100%",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
      "&:hover": {
        transform: "translateY(-4px)",
        boxShadow: "0 12px 32px rgba(0,0,0,0.09)",
      },
    }}
  >
    {/* Quote icon */}
    <Box
      aria-hidden="true"
      sx={{
        width: 40,
        height: 40,
        bgcolor: accent,
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        mb: 2.5,
        opacity: 0.9,
      }}
    >
      <QuoteIcon sx={{ fontSize: 20, color: "#FFFFFF" }} />
    </Box>

    {/* Quote text */}
    <Typography
      sx={{
        fontSize: "0.9375rem",
        color: "#334155",
        lineHeight: 1.75,
        fontStyle: "italic",
        flexGrow: 1,
        mb: 3,
      }}
    >
      "{quote}"
    </Typography>

    {/* Divider */}
    <Box sx={{ height: "1px", bgcolor: "#F1F5F9", mb: 2.5 }} />

    {/* Author row */}
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
      <Box
        aria-hidden="true"
        sx={{
          width: 42,
          height: 42,
          borderRadius: "50%",
          bgcolor: accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FFFFFF",
          fontSize: "0.8rem",
          fontWeight: 700,
          flexShrink: 0,
          opacity: 0.9,
        }}
      >
        {initials}
      </Box>
      <Box>
        <Typography
          sx={{ fontSize: "0.875rem", fontWeight: 600, color: "#0F172A" }}
        >
          {name}
        </Typography>
        <Typography sx={{ fontSize: "0.78rem", color: "#64748B" }}>
          {role} · {location}
        </Typography>
      </Box>
    </Box>
  </Box>
);

const RetailerTestimonials = () => {
  return (
    <Box
      component="section"
      aria-labelledby="testimonials-heading"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "#F8FAFC",
        borderTop: "1px solid #E2E8F0",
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
            Partner Stories
          </Typography>
          <Typography
            id="testimonials-heading"
            component="h2"
            sx={{
              fontSize: { xs: "1.75rem", md: "2.25rem" },
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#0F172A",
            }}
          >
            Trusted by Agents Across India
          </Typography>
        </Box>

        <Grid container spacing={2.5}>
          {testimonials.map((t) => (
            <Grid item xs={12} md={4} key={t.name}>
              <TestimonialCard {...t} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default RetailerTestimonials;
