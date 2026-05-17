import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
} from "@mui/material";
import {
  TrendingUp as TrendingUpIcon,
  Security as SecurityIcon,
  SupportAgent as SupportIcon,
  DevicesOther as DevicesIcon,
  WorkspacePremium as PremiumIcon,
  School as SchoolIcon,
  Rocket as RocketIcon,
  Handshake as HandshakeIcon,
} from "@mui/icons-material";

const features = [
  {
    icon: <TrendingUpIcon sx={{ fontSize: 24 }} />,
    iconColor: "#2563EB",
    iconBg: "#EFF6FF",
    title: "All-in-One Financial Hub",
    desc: "A complete suite of digital financial tools — AePS, DMT, Insurance, Utility Bills, and Travel — available from a single platform.",
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 24 }} />,
    iconColor: "#059669",
    iconBg: "#F0FDF4",
    title: "Bank-Grade Security",
    desc: "Every transaction is protected by 256-bit SSL encryption, multi-factor authentication, and real-time fraud monitoring.",
  },
  {
    icon: <SupportIcon sx={{ fontSize: 24 }} />,
    iconColor: "#7C3AED",
    iconBg: "#F5F3FF",
    title: "Dedicated Support Team",
    desc: "Our expert support team resolves issues promptly, ensuring zero downtime impact on your business operations.",
  },
  {
    icon: <DevicesIcon sx={{ fontSize: 24 }} />,
    iconColor: "#D97706",
    iconBg: "#FFFBEB",
    title: "Seamless Digital Access",
    desc: "Our platform is accessible across devices, bringing enterprise-quality banking to every retailer and their customers.",
  },
  {
    icon: <TrendingUpIcon sx={{ fontSize: 24 }} />,
    iconColor: "#DB2777",
    iconBg: "#FDF2F8",
    title: "Attractive Commission Structure",
    desc: "Competitive, transparent commission rates designed to maximize earnings for every agent partner in our network.",
  },
  {
    icon: <SchoolIcon sx={{ fontSize: 24 }} />,
    iconColor: "#0891B2",
    iconBg: "#ECFEFF",
    title: "Ongoing Product Training",
    desc: "Regular training programs and product guides keep every partner informed, confident, and ready to serve customers.",
  },
  {
    icon: <RocketIcon sx={{ fontSize: 24 }} />,
    iconColor: "#EA580C",
    iconBg: "#FFF7ED",
    title: "Fast Agent Onboarding",
    desc: "Get started in hours, not days. Our streamlined onboarding process ensures your business is live with minimal friction.",
  },
  {
    icon: <HandshakeIcon sx={{ fontSize: 24 }} />,
    iconColor: "#16A34A",
    iconBg: "#F0FDF4",
    title: "True Partnership Model",
    desc: "We invest in your growth. Every RizeXPay agent partner receives personalised support, tooling, and strategic guidance.",
  },
];

const FeatureCard = ({
  icon,
  iconColor,
  iconBg,
  title,
  desc,
}: (typeof features)[0]) => (
  <Box
    sx={{
      bgcolor: "#FFFFFF",
      border: "1px solid #E2E8F0",
      borderRadius: "12px",
      p: 3,
      height: "100%",
      display: "flex",
      flexDirection: "column",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
      "&:hover": {
        transform: "translateY(-4px)",
        boxShadow: "0 12px 32px rgba(0,0,0,0.09)",
        borderColor: "#CBD5E1",
      },
    }}
  >
    <Box
      aria-hidden="true"
      sx={{
        width: 48,
        height: 48,
        bgcolor: iconBg,
        borderRadius: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        mb: 2.5,
        color: iconColor,
        flexShrink: 0,
      }}
    >
      {icon}
    </Box>
    <Typography
      component="h3"
      sx={{
        fontSize: "0.9375rem",
        fontWeight: 600,
        color: "#0F172A",
        mb: 1,
        lineHeight: 1.4,
      }}
    >
      {title}
    </Typography>
    <Typography
      sx={{
        fontSize: "0.85rem",
        color: "#64748B",
        lineHeight: 1.65,
      }}
    >
      {desc}
    </Typography>
  </Box>
);

const FeaturesSection = () => {
  return (
    <Box
      component="section"
      aria-labelledby="features-heading"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "#F8FAFC",
        borderTop: "1px solid #E2E8F0",
      }}
    >
      <Container maxWidth="lg">
        {/* Section header */}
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
            Why RizeXPay
          </Typography>
          <Typography
            id="features-heading"
            component="h2"
            sx={{
              fontSize: { xs: "1.75rem", md: "2.25rem" },
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#0F172A",
              mb: 2,
            }}
          >
            Built for Agents. Trusted by Enterprises.
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: "1rem", md: "1.0625rem" },
              color: "#64748B",
              maxWidth: 560,
              mx: "auto",
              lineHeight: 1.7,
            }}
          >
            Everything you need to run a compliant, profitable digital banking
            outlet — on one reliable platform.
          </Typography>
        </Box>

        <Grid container spacing={2.5}>
          {features.map((feature) => (
            <Grid item xs={12} sm={6} md={3} key={feature.title}>
              <FeatureCard {...feature} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default FeaturesSection;
