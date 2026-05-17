import React from "react";
import {
  Box, Container, Typography, Grid, Button,
} from "@mui/material";
import {
  ArrowForward as ArrowForwardIcon,
  CheckCircle as CheckIcon,
  Fingerprint as FingerprintIcon,
  Shield as ShieldIcon,
  Groups as GroupsIcon,
  TrendingUp as TrendingUpIcon,
  EmojiObjects as MissionIcon,
  Visibility as VisionIcon,
  Stars as ValuesIcon,
  AccountBalance as RbiIcon,
  VerifiedUser as NpciIcon,
  Speed as SpeedIcon,
  SupportAgent as SupportIcon,
} from "@mui/icons-material";
import Link from "next/link";

const stats = [
  { value: "5L+",    label: "Active Agent Partners", color: "#2563EB", bg: "#EFF6FF" },
  { value: "₹20Cr+", label: "Daily Transactions",    color: "#059669", bg: "#F0FDF4" },
  { value: "10K+",  label: "PIN Codes Covered",      color: "#7C3AED", bg: "#F5F3FF" },
  { value: "2018",  label: "Year Founded",            color: "#D97706", bg: "#FFFBEB" },
];

const values = [
  {
    icon: <ShieldIcon sx={{ fontSize: 24, color: "#2563EB" }} />,
    bg: "#EFF6FF", border: "#BFDBFE",
    title: "Integrity",
    desc: "We operate with complete transparency. Every transaction, commission and policy is clearly communicated with no hidden terms.",
  },
  {
    icon: <GroupsIcon sx={{ fontSize: 24, color: "#059669" }} />,
    bg: "#F0FDF4", border: "#BBF7D0",
    title: "Inclusion",
    desc: "Financial services should reach every Indian, not just those near bank branches. We build for the last mile, not the last mile as an afterthought.",
  },
  {
    icon: <TrendingUpIcon sx={{ fontSize: 24, color: "#7C3AED" }} />,
    bg: "#F5F3FF", border: "#DDD6FE",
    title: "Partner Success",
    desc: "Our agents' profitability is our profitability. We invest in training, tooling and support because their success directly powers ours.",
  },
  {
    icon: <SpeedIcon sx={{ fontSize: 24, color: "#D97706" }} />,
    bg: "#FFFBEB", border: "#FDE68A",
    title: "Reliability",
    desc: "99.9% uptime SLA. Real-time settlement. Zero ambiguity on dispute resolution. Partners depend on us and we take that seriously.",
  },
];

const milestones = [
  { year: "2018", title: "Founded",             desc: "RizeXPay established in Nagaur, Rajasthan with a mission to bridge rural India's banking gap."              },
  { year: "2019", title: "First 1,000 Agents",  desc: "Reached 1,000 active retail partners across Rajasthan. AePS and DMT services launched."                  },
  { year: "2021", title: "Pan-India Expansion", desc: "Expanded to 15 states. Added BBPS utility bills, PAN card and insurance services to the platform."        },
  { year: "2023", title: "5 Lakh+ Partners",    desc: "Crossed 5 Lakh active agents. 10,000+ PIN codes served. ₹20 Crore+ daily transaction volume milestone." },
  { year: "2025", title: "28 States",           desc: "Platform now live across 28 states and UTs. Travel booking and micro ATM added to service portfolio."     },
];

const services = [
  { icon: <FingerprintIcon sx={{ fontSize: 20, color: "#2563EB" }} />, label: "AePS Banking",   href: "/services/aeps"          },
  { icon: <RbiIcon         sx={{ fontSize: 20, color: "#059669" }} />, label: "DMT Transfer",   href: "/services/dmt"           },
  { icon: <NpciIcon        sx={{ fontSize: 20, color: "#7C3AED" }} />, label: "Micro ATM",      href: "/services/m-atm"         },
  { icon: <ShieldIcon      sx={{ fontSize: 20, color: "#D97706" }} />, label: "Insurance",      href: "/services/insurance"     },
  { icon: <SpeedIcon       sx={{ fontSize: 20, color: "#DB2777" }} />, label: "Utility Bills",  href: "/services/utility-bills" },
  { icon: <GroupsIcon      sx={{ fontSize: 20, color: "#0891B2" }} />, label: "PAN Card",       href: "/services/pan-card"      },
];

const AboutUs = () => {
  return (
    <Box component="main">

      {/* ── HERO ─────────────────────────────────────── */}
      <Box
        component="section"
        aria-labelledby="about-h1"
        sx={{
          background: "linear-gradient(150deg, #F8FAFC 0%, #EFF6FF 55%, #F0FDF4 100%)",
          pt: { xs: 8, md: 12 },
          pb: { xs: 8, md: 11 },
          borderBottom: "1px solid #E2E8F0",
          position: "relative",
          overflow: "hidden",
          "&::after": {
            content: '""',
            position: "absolute",
            top: -80, right: -80,
            width: 500, height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          },
        }}
      >
        <Container maxWidth="lg">
          {/* Breadcrumb */}
          <Box component="nav" aria-label="Breadcrumb" sx={{ display: "flex", gap: 0.75, alignItems: "center", mb: 3 }}>
            <Box component={Link} href="/" sx={{ fontSize: "0.8rem", color: "#64748B", "&:hover": { color: "#2563EB" } }}>Home</Box>
            <Typography sx={{ fontSize: "0.8rem", color: "#CBD5E1" }}>›</Typography>
            <Typography sx={{ fontSize: "0.8rem", color: "#2563EB", fontWeight: 600 }}>About Us</Typography>
          </Box>

          <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.75,
                  bgcolor: "#DBEAFE",
                  border: "1px solid #BFDBFE",
                  borderRadius: "100px",
                  px: 1.75, py: 0.6, mb: 2.5,
                }}
              >
                <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "#2563EB" }} />
                <Typography sx={{ fontSize: "0.78rem", fontWeight: 600, color: "#1D4ED8" }}>
                  India's Trusted FinTech Platform
                </Typography>
              </Box>

              <Typography
                id="about-h1"
                component="h1"
                sx={{
                  fontSize: { xs: "2rem", md: "2.875rem" },
                  fontWeight: 800,
                  color: "#0F172A",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                  mb: 2,
                }}
              >
                Empowering{" "}
                <Box component="span" sx={{ color: "#2563EB" }}>5 Lakh+</Box>{" "}
                Agent Partners Across India
              </Typography>

              <Typography
                sx={{ fontSize: "1.0625rem", color: "#475569", lineHeight: 1.75, mb: 4, maxWidth: 520 }}
              >
                RizeXPay Solutions Pvt Ltd is a Nagaur-based enterprise FinTech company
                building India's largest agent banking network. We deliver Aadhaar banking,
                money transfer, insurance, bill payments and more — to every corner of rural
                BHARAT through our retail partner ecosystem.
              </Typography>

              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Button
                  component={Link}
                  href="/agent"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    bgcolor: "#2563EB", color: "#fff",
                    px: 3.5, py: 1.5, borderRadius: "9px",
                    fontWeight: 700, fontSize: "0.9375rem",
                    boxShadow: "0 4px 16px rgba(37,99,235,0.28)",
                    "&:hover": { bgcolor: "#1D4ED8", transform: "translateY(-1px)" },
                    transition: "all 0.2s",
                  }}
                >
                  Join Our Network
                </Button>
                <Button
                  component={Link}
                  href="/services/aeps"
                  variant="outlined"
                  size="large"
                  sx={{
                    color: "#334155", borderColor: "#CBD5E1",
                    px: 3.5, py: 1.5, borderRadius: "9px", bgcolor: "#FFFFFF",
                    "&:hover": { bgcolor: "#F8FAFC", borderColor: "#94A3B8" },
                  }}
                >
                  View Services
                </Button>
              </Box>
            </Grid>

            {/* Stats panel */}
            <Grid item xs={12} md={6}>
              <Box sx={{ bgcolor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "18px", p: 3.5, boxShadow: "0 8px 36px rgba(0,0,0,0.07)" }}>
                <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#94A3B8", letterSpacing: "0.1em", textTransform: "uppercase", mb: 2.5 }}>
                  Company At a Glance
                </Typography>
                <Grid container spacing={1.5} sx={{ mb: 2.5 }}>
                  {stats.map((s) => (
                    <Grid item xs={6} key={s.label}>
                      <Box sx={{ bgcolor: s.bg, border: `1px solid ${s.color}22`, borderRadius: "10px", p: 2.25, textAlign: "center" }}>
                        <Typography sx={{ fontSize: { xs: "1.625rem", md: "2rem" }, fontWeight: 800, color: s.color, lineHeight: 1.1, mb: 0.4 }}>
                          {s.value}
                        </Typography>
                        <Typography sx={{ fontSize: "0.74rem", color: "#64748B", fontWeight: 500, lineHeight: 1.35 }}>
                          {s.label}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
                <Box sx={{ pt: 2.5, borderTop: "1px solid #F1F5F9", display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {["RBI Authorised", "NPCI Certified", "IRDAI Partner", "NSDL Authorised"].map((b) => (
                    <Box key={b} sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                      <CheckIcon sx={{ fontSize: 14, color: "#10B981" }} />
                      <Typography sx={{ fontSize: "0.75rem", color: "#475569", fontWeight: 500 }}>{b}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── OUR STORY ────────────────────────────────── */}
      <Box
        component="section"
        aria-labelledby="story-h2"
        sx={{ py: { xs: 8, md: 11 }, bgcolor: "#FFFFFF", borderBottom: "1px solid #E2E8F0" }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 6, md: 10 }} alignItems="center">
            <Grid item xs={12} md={5}>
              <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", letterSpacing: "0.1em", textTransform: "uppercase", mb: 1.5 }}>
                Our Story
              </Typography>
              <Typography
                id="story-h2"
                component="h2"
                sx={{ fontSize: { xs: "1.75rem", md: "2.25rem" }, fontWeight: 700, color: "#0F172A", letterSpacing: "-0.02em", lineHeight: 1.2, mb: 2.5 }}
              >
                From Nagaur to Every Corner of BHARAT
              </Typography>
              <Typography sx={{ fontSize: "1rem", color: "#64748B", lineHeight: 1.75, mb: 2.5 }}>
                RizeXPay was founded in Nagaur, Rajasthan with a single belief: every Indian
                deserves access to financial services, regardless of where they live. In 2018,
                we started with a small team and a big mission — to build a technology platform
                that turns every retail shop into a banking outlet.
              </Typography>
              <Typography sx={{ fontSize: "1rem", color: "#64748B", lineHeight: 1.75, mb: 2.5 }}>
                Today, we serve over 5 Lakh active agent partners across 28 states, processing
                more than ₹20 Crore in transactions every single day. Our platform runs on NPCI
                infrastructure, carries RBI authorisation, and adheres to every regulatory standard
                that governs India's financial services industry.
              </Typography>
              <Typography sx={{ fontSize: "1rem", color: "#64748B", lineHeight: 1.75 }}>
                But numbers don't capture the real story — it's the farmer in rural Rajasthan
                who can now withdraw his pension without a 40 km journey to a bank branch, or
                the migrant worker in Delhi who sends money home in 60 seconds. That is why we
                build what we build.
              </Typography>
            </Grid>

            {/* Timeline */}
            <Grid item xs={12} md={7}>
              <Box sx={{ position: "relative", pl: 3 }}>
                <Box
                  aria-hidden="true"
                  sx={{
                    position: "absolute",
                    left: "11px",
                    top: 0,
                    bottom: 0,
                    width: "2px",
                    bgcolor: "#E2E8F0",
                  }}
                />
                {milestones.map((m, idx) => (
                  <Box key={m.year} sx={{ position: "relative", mb: idx < milestones.length - 1 ? 3.5 : 0 }}>
                    <Box
                      aria-hidden="true"
                      sx={{
                        position: "absolute",
                        left: -23,
                        top: 4,
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        bgcolor: "#2563EB",
                        border: "3px solid #FFFFFF",
                        boxShadow: "0 0 0 2px #BFDBFE",
                        zIndex: 1,
                      }}
                    />
                    <Box
                      sx={{
                        bgcolor: "#F8FAFC",
                        border: "1px solid #E2E8F0",
                        borderRadius: "10px",
                        p: 2.5,
                        ml: 1,
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.75 }}>
                        <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", bgcolor: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: "4px", px: 1, py: 0.3 }}>
                          {m.year}
                        </Typography>
                        <Typography sx={{ fontSize: "0.9375rem", fontWeight: 600, color: "#0F172A" }}>
                          {m.title}
                        </Typography>
                      </Box>
                      <Typography sx={{ fontSize: "0.84rem", color: "#64748B", lineHeight: 1.65 }}>
                        {m.desc}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── MISSION · VISION · VALUES ────────────────── */}
      <Box
        component="section"
        aria-labelledby="mvv-h2"
        sx={{ py: { xs: 8, md: 11 }, bgcolor: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}>
            <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", letterSpacing: "0.1em", textTransform: "uppercase", mb: 1.5 }}>
              Purpose
            </Typography>
            <Typography id="mvv-h2" component="h2" sx={{ fontSize: { xs: "1.75rem", md: "2.25rem" }, fontWeight: 700, color: "#0F172A", letterSpacing: "-0.02em" }}>
              Mission, Vision & Values
            </Typography>
          </Box>

          {/* Mission & Vision */}
          <Grid container spacing={2.5} sx={{ mb: 4 }}>
            <Grid item xs={12} md={6}>
              <Box sx={{ bgcolor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "14px", p: 4, height: "100%" }}>
                <Box sx={{ width: 52, height: 52, bgcolor: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", mb: 2.5 }}>
                  <MissionIcon sx={{ fontSize: 26, color: "#2563EB" }} />
                </Box>
                <Typography component="h3" sx={{ fontSize: "1.125rem", fontWeight: 700, color: "#0F172A", mb: 1.5 }}>
                  Our Mission
                </Typography>
                <Typography sx={{ fontSize: "0.9375rem", color: "#64748B", lineHeight: 1.75 }}>
                  To democratise financial services in India by building a technology platform
                  that empowers every retail entrepreneur — regardless of city or village — to
                  offer banking, payments and financial protection to their local community.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ bgcolor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "14px", p: 4, height: "100%" }}>
                <Box sx={{ width: 52, height: 52, bgcolor: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", mb: 2.5 }}>
                  <VisionIcon sx={{ fontSize: 26, color: "#059669" }} />
                </Box>
                <Typography component="h3" sx={{ fontSize: "1.125rem", fontWeight: 700, color: "#0F172A", mb: 1.5 }}>
                  Our Vision
                </Typography>
                <Typography sx={{ fontSize: "0.9375rem", color: "#64748B", lineHeight: 1.75 }}>
                  An India where every citizen — from tier-1 cities to the most remote villages
                  — has seamless access to the full spectrum of financial services through a
                  trusted local agent, powered by RizeXPay's enterprise platform.
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Values */}
          <Grid container spacing={2.5}>
            {values.map((v) => (
              <Grid item xs={12} sm={6} md={3} key={v.title}>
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
                  <Box sx={{ width: 48, height: 48, bgcolor: v.bg, border: `1px solid ${v.border}`, borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", mb: 2.5 }}>
                    {v.icon}
                  </Box>
                  <Typography component="h3" sx={{ fontSize: "0.9375rem", fontWeight: 600, color: "#0F172A", mb: 1 }}>
                    {v.title}
                  </Typography>
                  <Typography sx={{ fontSize: "0.84rem", color: "#64748B", lineHeight: 1.65 }}>
                    {v.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── SERVICES OVERVIEW ────────────────────────── */}
      <Box
        component="section"
        aria-labelledby="services-h2"
        sx={{ py: { xs: 8, md: 10 }, bgcolor: "#FFFFFF", borderBottom: "1px solid #E2E8F0" }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, justifyContent: "space-between", alignItems: { xs: "flex-start", md: "center" }, mb: { xs: 5, md: 7 }, gap: 2 }}>
            <Box>
              <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", letterSpacing: "0.1em", textTransform: "uppercase", mb: 1.5 }}>
                What We Offer
              </Typography>
              <Typography id="services-h2" component="h2" sx={{ fontSize: { xs: "1.75rem", md: "2.25rem" }, fontWeight: 700, color: "#0F172A", letterSpacing: "-0.02em" }}>
                Our Service Portfolio
              </Typography>
            </Box>
            <Button component={Link} href="/services/aeps" variant="outlined" endIcon={<ArrowForwardIcon />}
              sx={{ borderColor: "#CBD5E1", color: "#334155", borderRadius: "8px", "&:hover": { bgcolor: "#F8FAFC" } }}
            >
              Explore All
            </Button>
          </Box>

          <Grid container spacing={2}>
            {services.map((s) => (
              <Grid item xs={6} sm={4} md={2} key={s.label}>
                <Box
                  component={Link}
                  href={s.href}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    bgcolor: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    borderRadius: "12px",
                    p: 2.5,
                    textDecoration: "none",
                    transition: "transform 0.2s, box-shadow 0.2s, border-color 0.2s",
                    "&:hover": { transform: "translateY(-4px)", boxShadow: "0 8px 24px rgba(0,0,0,0.08)", borderColor: "#CBD5E1", bgcolor: "#FFFFFF" },
                  }}
                >
                  <Box sx={{ mb: 1.25 }}>{s.icon}</Box>
                  <Typography sx={{ fontSize: "0.82rem", fontWeight: 600, color: "#0F172A", lineHeight: 1.3 }}>
                    {s.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── CTA ──────────────────────────────────────── */}
      <Box component="section" aria-label="Join network CTA" sx={{ py: { xs: 7, md: 10 }, bgcolor: "#F8FAFC" }}>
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
                background: "radial-gradient(circle at 70% 30%, rgba(37,99,235,0.15) 0%, transparent 60%)",
                pointerEvents: "none",
              },
            }}
          >
            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#60A5FA", letterSpacing: "0.1em", textTransform: "uppercase", mb: 1.5 }}>
                Partner With Us
              </Typography>
              <Typography component="h2" sx={{ fontSize: { xs: "1.625rem", md: "2.25rem" }, fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.025em", lineHeight: 1.15, mb: 2 }}>
                Ready to Join India's Largest Agent Banking Network?
              </Typography>
              <Typography sx={{ fontSize: "1rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.7, mb: 4, maxWidth: 480, mx: "auto" }}>
                Register as a RizeXPay agent today. Zero joining fee. Same-day activation.
                Start earning from your first transaction.
              </Typography>
              <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
                <Button
                  component={Link}
                  href="/agent"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    bgcolor: "#2563EB", color: "#fff", fontWeight: 700,
                    px: 3.5, py: 1.5, borderRadius: "9px",
                    "&:hover": { bgcolor: "#1D4ED8", transform: "translateY(-1px)" },
                    transition: "all 0.2s",
                  }}
                >
                  Become an Agent
                </Button>
                <Button
                  component={Link}
                  href="/careers"
                  variant="outlined"
                  size="large"
                  sx={{ color: "rgba(255,255,255,0.85)", borderColor: "rgba(255,255,255,0.25)", px: 3.5, py: 1.5, borderRadius: "9px", "&:hover": { bgcolor: "rgba(255,255,255,0.08)" } }}
                >
                  View Careers
                </Button>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default AboutUs;
