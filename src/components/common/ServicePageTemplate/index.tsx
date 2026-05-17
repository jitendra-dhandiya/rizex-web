import React, { useState } from "react";
import {
  Box, Container, Typography, Grid, Button, Accordion,
  AccordionSummary, AccordionDetails, Chip,
} from "@mui/material";
import {
  ArrowForward as ArrowForwardIcon,
  ExpandMore as ExpandMoreIcon,
  CheckCircle as CheckIcon,
  Fingerprint as FingerprintIcon,
  AccountBalance as AccountBalanceIcon,
  TrendingUp as TrendingUpIcon,
  Speed as SpeedIcon,
  Security as SecurityIcon,
  SupportAgent as SupportAgentIcon,
  CreditCard as CreditCardIcon,
  Edit as EditIcon,
  Refresh as RefreshIcon,
  AttachMoney as AttachMoneyIcon,
  HealthAndSafety as HealthAndSafetyIcon,
  Groups as GroupsIcon,
  Bolt as BoltIcon,
  Repeat as RepeatIcon,
  Devices as DevicesIcon,
  DirectionsBus as DirectionsBusIcon,
  Flight as FlightIcon,
  Train as TrainIcon,
  ConfirmationNumber as ConfirmationNumberIcon,
  LocalAtm as LocalAtmIcon,
  Receipt as ReceiptIcon,
  Shield as ShieldIcon,
} from "@mui/icons-material";
import Link from "next/link";
import type { ServiceData } from "@/config/static/servicesData";

const iconMap: Record<string, React.ReactNode> = {
  Fingerprint:       <FingerprintIcon      sx={{ fontSize: 24 }} />,
  AccountBalance:    <AccountBalanceIcon   sx={{ fontSize: 24 }} />,
  TrendingUp:        <TrendingUpIcon       sx={{ fontSize: 24 }} />,
  Speed:             <SpeedIcon            sx={{ fontSize: 24 }} />,
  Security:          <SecurityIcon         sx={{ fontSize: 24 }} />,
  SupportAgent:      <SupportAgentIcon     sx={{ fontSize: 24 }} />,
  CreditCard:        <CreditCardIcon       sx={{ fontSize: 24 }} />,
  Edit:              <EditIcon             sx={{ fontSize: 24 }} />,
  Refresh:           <RefreshIcon          sx={{ fontSize: 24 }} />,
  AttachMoney:       <AttachMoneyIcon      sx={{ fontSize: 24 }} />,
  HealthAndSafety:   <HealthAndSafetyIcon  sx={{ fontSize: 24 }} />,
  Groups:            <GroupsIcon           sx={{ fontSize: 24 }} />,
  Bolt:              <BoltIcon             sx={{ fontSize: 24 }} />,
  Repeat:            <RepeatIcon           sx={{ fontSize: 24 }} />,
  Devices:           <DevicesIcon          sx={{ fontSize: 24 }} />,
  DirectionsBus:     <DirectionsBusIcon    sx={{ fontSize: 24 }} />,
  Flight:            <FlightIcon           sx={{ fontSize: 24 }} />,
  Train:             <TrainIcon            sx={{ fontSize: 24 }} />,
  ConfirmationNum:   <ConfirmationNumberIcon sx={{ fontSize: 24 }} />,
  LocalAtm:          <LocalAtmIcon         sx={{ fontSize: 24 }} />,
  Receipt:           <ReceiptIcon          sx={{ fontSize: 24 }} />,
  Shield:            <ShieldIcon           sx={{ fontSize: 24 }} />,
};

interface Props { service: ServiceData }

const ServicePageTemplate = ({ service }: Props) => {
  const [expanded, setExpanded] = useState<string | false>(false);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home",     item: "https://rizexpay.com"          },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://rizexpay.com/services"  },
      { "@type": "ListItem", position: 3, name: service.shortName, item: `https://rizexpay.com/services/${service.slug}` },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <Box component="main">
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service.jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ── HERO ─────────────────────────────────────── */}
      <Box
        component="section"
        aria-labelledby="service-h1"
        sx={{
          background: `linear-gradient(150deg, ${service.accentBg} 0%, #F8FAFC 60%, #FFFFFF 100%)`,
          pt: { xs: 8, md: 12 },
          pb: { xs: 7, md: 11 },
          borderBottom: "1px solid #E2E8F0",
          position: "relative",
          overflow: "hidden",
          "&::after": {
            content: '""',
            position: "absolute",
            top: -80, right: -60,
            width: 400, height: 400,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${service.accentColor}12 0%, transparent 70%)`,
            pointerEvents: "none",
          },
        }}
      >
        <Container maxWidth="lg">
          {/* Breadcrumb */}
          <Box
            component="nav"
            aria-label="Breadcrumb"
            sx={{ display: "flex", alignItems: "center", gap: 0.75, mb: 3, flexWrap: "wrap" }}
          >
            {[
              { label: "Home",     href: "/"         },
              { label: "Services", href: "/services" },
              { label: service.shortName, href: null },
            ].map((crumb, i, arr) => (
              <React.Fragment key={crumb.label}>
                {crumb.href ? (
                  <Box
                    component={Link}
                    href={crumb.href}
                    sx={{ fontSize: "0.8rem", color: "#64748B", "&:hover": { color: service.accentColor } }}
                  >
                    {crumb.label}
                  </Box>
                ) : (
                  <Typography sx={{ fontSize: "0.8rem", color: service.accentColor, fontWeight: 600 }}>
                    {crumb.label}
                  </Typography>
                )}
                {i < arr.length - 1 && (
                  <Typography sx={{ fontSize: "0.8rem", color: "#CBD5E1" }}>›</Typography>
                )}
              </React.Fragment>
            ))}
          </Box>

          <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
            {/* Left — copy */}
            <Grid item xs={12} md={7}>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.75,
                  bgcolor: service.accentBg,
                  border: `1px solid ${service.accentBorder}`,
                  borderRadius: "100px",
                  px: 1.75,
                  py: 0.6,
                  mb: 2.5,
                }}
              >
                <Box
                  sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: service.accentColor }}
                />
                <Typography sx={{ fontSize: "0.78rem", fontWeight: 600, color: service.accentColor }}>
                  {service.badge}
                </Typography>
              </Box>

              <Typography
                id="service-h1"
                component="h1"
                sx={{
                  fontSize: { xs: "1.875rem", sm: "2.25rem", md: "2.875rem" },
                  fontWeight: 800,
                  color: "#0F172A",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                  mb: 1.5,
                }}
              >
                {service.name}
              </Typography>

              <Typography
                component="p"
                sx={{
                  fontSize: { xs: "1.0625rem", md: "1.125rem" },
                  fontWeight: 600,
                  color: service.accentColor,
                  mb: 2,
                  lineHeight: 1.4,
                }}
              >
                {service.tagline}
              </Typography>

              <Typography
                component="p"
                sx={{
                  fontSize: "1rem",
                  color: "#475569",
                  lineHeight: 1.75,
                  maxWidth: 560,
                  mb: 4,
                }}
              >
                {service.description}
              </Typography>

              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Button
                  component={Link}
                  href="/agent"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    bgcolor: service.accentColor,
                    color: "#fff",
                    px: 3.5,
                    py: 1.5,
                    borderRadius: "9px",
                    fontWeight: 700,
                    fontSize: "0.9375rem",
                    boxShadow: `0 4px 16px ${service.accentColor}38`,
                    "&:hover": {
                      filter: "brightness(0.9)",
                      transform: "translateY(-1px)",
                      boxShadow: `0 8px 24px ${service.accentColor}48`,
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
                    borderRadius: "9px",
                    bgcolor: "#FFFFFF",
                    "&:hover": { bgcolor: "#F8FAFC", borderColor: "#94A3B8" },
                  }}
                >
                  Learn More
                </Button>
              </Box>
            </Grid>

            {/* Right — stats panel */}
            <Grid item xs={12} md={5}>
              <Box
                sx={{
                  bgcolor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  borderRadius: "18px",
                  p: 3.5,
                  boxShadow: "0 8px 36px rgba(0,0,0,0.07)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    color: "#94A3B8",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    mb: 2.5,
                  }}
                >
                  Service Highlights
                </Typography>
                <Grid container spacing={1.5}>
                  {service.stats.map((s) => (
                    <Grid item xs={6} key={s.label}>
                      <Box
                        sx={{
                          bgcolor: service.accentBg,
                          border: `1px solid ${service.accentBorder}`,
                          borderRadius: "10px",
                          p: 2.25,
                          textAlign: "center",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: { xs: "1.5rem", md: "1.75rem" },
                            fontWeight: 800,
                            color: service.accentColor,
                            lineHeight: 1.1,
                            letterSpacing: "-0.02em",
                            mb: 0.4,
                          }}
                        >
                          {s.value}
                        </Typography>
                        <Typography sx={{ fontSize: "0.74rem", color: "#64748B", fontWeight: 500, lineHeight: 1.35 }}>
                          {s.label}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Box sx={{ mt: 2.5, pt: 2.5, borderTop: "1px solid #F1F5F9" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <CheckIcon sx={{ fontSize: 16, color: "#10B981" }} />
                    <Typography sx={{ fontSize: "0.8rem", color: "#64748B" }}>
                      RBI Authorised · NPCI Certified · 256-bit Encrypted
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── HOW IT WORKS ─────────────────────────────── */}
      <Box
        component="section"
        aria-labelledby="how-it-works-h2"
        sx={{ py: { xs: 7, md: 10 }, bgcolor: "#FFFFFF", borderBottom: "1px solid #E2E8F0" }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
            <Typography
              sx={{ fontSize: "0.75rem", fontWeight: 700, color: service.accentColor, letterSpacing: "0.1em", textTransform: "uppercase", mb: 1.5 }}
            >
              Process
            </Typography>
            <Typography
              id="how-it-works-h2"
              component="h2"
              sx={{ fontSize: { xs: "1.625rem", md: "2rem" }, fontWeight: 700, color: "#0F172A", letterSpacing: "-0.02em" }}
            >
              How It Works — 4 Simple Steps
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            {service.steps.map((s, idx) => (
              <Grid item xs={12} sm={6} md={3} key={s.step}>
                <Box
                  sx={{
                    bgcolor: idx % 2 === 0 ? "#F8FAFC" : "#FFFFFF",
                    border: "1px solid #E2E8F0",
                    borderRadius: "12px",
                    p: 3,
                    height: "100%",
                    position: "relative",
                  }}
                >
                  <Typography
                    aria-hidden="true"
                    sx={{
                      fontSize: "2.5rem",
                      fontWeight: 800,
                      color: service.accentBorder,
                      lineHeight: 1,
                      mb: 1.5,
                      letterSpacing: "-0.04em",
                    }}
                  >
                    {s.step}
                  </Typography>
                  <Typography
                    component="h3"
                    sx={{ fontSize: "0.9375rem", fontWeight: 600, color: "#0F172A", mb: 1, lineHeight: 1.35 }}
                  >
                    {s.title}
                  </Typography>
                  <Typography sx={{ fontSize: "0.84rem", color: "#64748B", lineHeight: 1.65 }}>
                    {s.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── BENEFITS / FEATURES ──────────────────────── */}
      <Box
        component="section"
        aria-labelledby="benefits-h2"
        sx={{ py: { xs: 7, md: 10 }, bgcolor: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
            <Typography
              sx={{ fontSize: "0.75rem", fontWeight: 700, color: service.accentColor, letterSpacing: "0.1em", textTransform: "uppercase", mb: 1.5 }}
            >
              Why Choose This Service
            </Typography>
            <Typography
              id="benefits-h2"
              component="h2"
              sx={{ fontSize: { xs: "1.625rem", md: "2rem" }, fontWeight: 700, color: "#0F172A", letterSpacing: "-0.02em", maxWidth: 560, mx: "auto" }}
            >
              Key Benefits for RizeXPay {service.shortName} Agents
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            {service.benefits.map((b) => (
              <Grid item xs={12} sm={6} md={4} key={b.title}>
                <Box
                  sx={{
                    bgcolor: "#FFFFFF",
                    border: "1px solid #E2E8F0",
                    borderRadius: "12px",
                    p: 3,
                    height: "100%",
                    transition: "transform 0.2s, box-shadow 0.2s",
                    "&:hover": { transform: "translateY(-4px)", boxShadow: "0 12px 32px rgba(0,0,0,0.08)" },
                  }}
                >
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      bgcolor: service.accentBg,
                      border: `1px solid ${service.accentBorder}`,
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: service.accentColor,
                      mb: 2.5,
                    }}
                  >
                    {iconMap[b.iconName] ?? <CheckIcon sx={{ fontSize: 24 }} />}
                  </Box>
                  <Typography
                    component="h3"
                    sx={{ fontSize: "0.9375rem", fontWeight: 600, color: "#0F172A", mb: 1, lineHeight: 1.35 }}
                  >
                    {b.title}
                  </Typography>
                  <Typography sx={{ fontSize: "0.84rem", color: "#64748B", lineHeight: 1.65 }}>
                    {b.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── FAQ ──────────────────────────────────────── */}
      <Box
        component="section"
        aria-labelledby="faq-h2"
        sx={{ py: { xs: 7, md: 10 }, bgcolor: "#FFFFFF", borderBottom: "1px solid #E2E8F0" }}
      >
        <Container maxWidth="md">
          <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
            <Typography
              sx={{ fontSize: "0.75rem", fontWeight: 700, color: service.accentColor, letterSpacing: "0.1em", textTransform: "uppercase", mb: 1.5 }}
            >
              FAQ
            </Typography>
            <Typography
              id="faq-h2"
              component="h2"
              sx={{ fontSize: { xs: "1.625rem", md: "2rem" }, fontWeight: 700, color: "#0F172A", letterSpacing: "-0.02em" }}
            >
              Frequently Asked Questions
            </Typography>
            <Typography sx={{ fontSize: "1rem", color: "#64748B", mt: 1.5, lineHeight: 1.7 }}>
              Everything you need to know about our {service.shortName} service.
            </Typography>
          </Box>

          <Box>
            {service.faqs.map((faq, idx) => (
              <Accordion
                key={idx}
                expanded={expanded === `faq-${idx}`}
                onChange={(_, isExp) => setExpanded(isExp ? `faq-${idx}` : false)}
                disableGutters
                elevation={0}
                sx={{
                  mb: 1.5,
                  border: "1px solid",
                  borderColor: expanded === `faq-${idx}` ? service.accentBorder : "#E2E8F0",
                  borderRadius: "10px !important",
                  bgcolor: expanded === `faq-${idx}` ? service.accentBg : "#FFFFFF",
                  "&::before": { display: "none" },
                  transition: "border-color 0.2s, background 0.2s",
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon sx={{ color: service.accentColor }} />}
                  sx={{ px: 3, py: 0.5 }}
                >
                  <Typography
                    component="h3"
                    sx={{ fontSize: "0.9375rem", fontWeight: 600, color: "#0F172A", lineHeight: 1.4, pr: 2 }}
                  >
                    {faq.q}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 3, pb: 2.5 }}>
                  <Typography sx={{ fontSize: "0.9rem", color: "#475569", lineHeight: 1.75 }}>
                    {faq.a}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── CTA ──────────────────────────────────────── */}
      <Box
        component="section"
        aria-label="Call to action"
        sx={{ py: { xs: 7, md: 10 }, bgcolor: "#F8FAFC" }}
      >
        <Container maxWidth="md">
          <Box
            sx={{
              bgcolor: "#0F172A",
              borderRadius: "20px",
              p: { xs: 4, md: 6 },
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                inset: 0,
                background: `radial-gradient(circle at 70% 30%, ${service.accentColor}20 0%, transparent 60%)`,
                pointerEvents: "none",
              },
            }}
          >
            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Typography
                sx={{
                  fontSize: "0.72rem", fontWeight: 700, color: "#60A5FA",
                  letterSpacing: "0.1em", textTransform: "uppercase", mb: 1.5,
                }}
              >
                Start Today
              </Typography>
              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: "1.625rem", md: "2.25rem" },
                  fontWeight: 800, color: "#FFFFFF",
                  letterSpacing: "-0.025em", lineHeight: 1.15, mb: 2,
                }}
              >
                Start Offering {service.shortName} Services Today
              </Typography>
              <Typography
                sx={{ fontSize: "1rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.7, mb: 4, maxWidth: 480, mx: "auto" }}
              >
                Join 5 Lakh+ RizeXPay agents across India earning daily commissions
                while serving their community's financial needs.
              </Typography>
              <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
                <Button
                  component={Link}
                  href="/agent"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    bgcolor: service.accentColor,
                    color: "#fff",
                    fontWeight: 700,
                    px: 3.5,
                    py: 1.5,
                    borderRadius: "9px",
                    fontSize: "0.9375rem",
                    "&:hover": { filter: "brightness(0.88)", transform: "translateY(-1px)" },
                    transition: "all 0.2s",
                  }}
                >
                  Become an Agent
                </Button>
                <Button
                  component={Link}
                  href="/"
                  variant="outlined"
                  size="large"
                  sx={{
                    color: "rgba(255,255,255,0.85)",
                    borderColor: "rgba(255,255,255,0.25)",
                    px: 3.5, py: 1.5,
                    borderRadius: "9px",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.5)" },
                  }}
                >
                  Explore All Services
                </Button>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default ServicePageTemplate;
