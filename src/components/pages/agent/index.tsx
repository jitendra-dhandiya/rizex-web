import React, { useState } from "react";
import {
  Box, Container, Typography, Grid, Button,
  Accordion, AccordionSummary, AccordionDetails,
} from "@mui/material";
import {
  ArrowForward as ArrowForwardIcon,
  CheckCircle as CheckIcon,
  Storefront as RetailerIcon,
  Business as DistributorIcon,
  AccountBalance as MasterIcon,
  ExpandMore as ExpandMoreIcon,
  Person as PersonIcon,
  HowToReg as RegisterIcon,
  Wallet as WalletIcon,
  TrendingUp as TrendingUpIcon,
  Speed as SpeedIcon,
  Security as SecurityIcon,
  SupportAgent as SupportIcon,
  Groups as NetworkIcon,
  AttachMoney as MoneyIcon,
} from "@mui/icons-material";
import Link from "next/link";

const tiers = [
  {
    icon: <RetailerIcon sx={{ fontSize: 32, color: "#2563EB" }} />,
    iconBg: "#EFF6FF",
    iconBorder: "#BFDBFE",
    accentColor: "#2563EB",
    title: "Retailer",
    subtitle: "Start earning from day one",
    investment: "₹1,999",
    investmentLabel: "one-time registration fee",
    highlight: "Best for first-time agents",
    highlightBg: "#EFF6FF",
    highlightColor: "#1D4ED8",
    benefits: [
      "Access to all 7 financial services immediately",
      "Single unified wallet for all transactions",
      "Real-time transaction dashboard and reports",
      "Attractive commission on every transaction",
      "24/7 customer support via phone and chat",
      "Free product training and onboarding",
      "Works 24 hours, 7 days a week — no downtime",
      "Dedicated relationship manager assigned",
    ],
    cta: "Apply as Retailer",
  },
  {
    icon: <DistributorIcon sx={{ fontSize: 32, color: "#059669" }} />,
    iconBg: "#F0FDF4",
    iconBorder: "#BBF7D0",
    accentColor: "#059669",
    title: "Distributor",
    subtitle: "Build your own retailer network",
    investment: "₹19,999",
    investmentLabel: "one-time registration fee",
    highlight: "Earn ₹40K–₹60K/month",
    highlightBg: "#F0FDF4",
    highlightColor: "#059669",
    benefits: [
      "Create unlimited retailer accounts under you",
      "Earn commission on every retailer transaction",
      "Earn additional income for each retailer onboarded",
      "Full training support for your retailer network",
      "One-time investment, lifetime earning potential",
      "Priority customer support and escalation path",
      "Business analytics dashboard for your network",
      "Marketing materials and co-branding support",
    ],
    cta: "Apply as Distributor",
  },
  {
    icon: <MasterIcon sx={{ fontSize: 32, color: "#7C3AED" }} />,
    iconBg: "#F5F3FF",
    iconBorder: "#DDD6FE",
    accentColor: "#7C3AED",
    title: "Master Distributor",
    subtitle: "Unlimited income opportunity",
    investment: "₹29,999",
    investmentLabel: "one-time registration fee",
    highlight: "Unlimited earning potential",
    highlightBg: "#F5F3FF",
    highlightColor: "#6D28D9",
    benefits: [
      "Create unlimited Distributor accounts under you",
      "Earn multi-level commission on entire network",
      "Commission on every transaction in your tree",
      "Dedicated strategic support from RizeXPay team",
      "Priority API access and advanced reporting",
      "Regional exclusivity in certain geographies",
      "Co-marketing budgets for network expansion",
      "Quarterly business review and growth planning",
    ],
    cta: "Apply as Master Distributor",
  },
];

const steps = [
  { icon: <RegisterIcon sx={{ fontSize: 26, color: "#2563EB" }} />, bg: "#EFF6FF", border: "#BFDBFE", step: "01", title: "Choose Your Tier",    desc: "Select Retailer, Distributor or Master Distributor based on your investment capacity and growth ambition." },
  { icon: <PersonIcon   sx={{ fontSize: 26, color: "#059669" }} />, bg: "#F0FDF4", border: "#BBF7D0", step: "02", title: "Submit KYC",           desc: "Complete Aadhaar-based video KYC online. No branch visit required. Approval within 24 business hours."  },
  { icon: <WalletIcon   sx={{ fontSize: 26, color: "#7C3AED" }} />, bg: "#F5F3FF", border: "#DDD6FE", step: "03", title: "Fund Your Wallet",     desc: "Transfer registration fee and initial working capital via NEFT/IMPS/UPI. Wallet activated instantly."   },
  { icon: <MoneyIcon    sx={{ fontSize: 26, color: "#D97706" }} />, bg: "#FFFBEB", border: "#FDE68A", step: "04", title: "Start Earning",        desc: "Your account is live. Start serving customers and earning commission from the very first transaction."   },
];

const perks = [
  { icon: <SpeedIcon     sx={{ fontSize: 22, color: "#2563EB" }} />, bg: "#EFF6FF", title: "Same-Day Activation",       desc: "Complete KYC by 3 PM and your account is active the same evening. No waiting."              },
  { icon: <SecurityIcon  sx={{ fontSize: 22, color: "#059669" }} />, bg: "#F0FDF4", title: "Zero Fraud Liability",      desc: "All transactions are NPCI-protected. Agent fraud liability is managed under RBI framework."   },
  { icon: <TrendingUpIcon sx={{ fontSize: 22, color: "#7C3AED" }} />, bg: "#F5F3FF", title: "Daily Commission Payouts", desc: "Commissions earned yesterday are credited to your wallet every morning by 9 AM."            },
  { icon: <SupportIcon   sx={{ fontSize: 22, color: "#D97706" }} />, bg: "#FFFBEB", title: "24/7 Agent Support",        desc: "Dedicated helpline for agents. Average response time under 4 minutes during business hours." },
  { icon: <NetworkIcon   sx={{ fontSize: 22, color: "#DB2777" }} />, bg: "#FDF2F8", title: "Free Product Training",     desc: "Video tutorials, live webinars and printed guides for every service in your portal."          },
  { icon: <MoneyIcon     sx={{ fontSize: 22, color: "#0891B2" }} />, bg: "#ECFEFF", title: "Transparent Commission",    desc: "Commission rates are fixed and published. No hidden deductions. Audit trail for every payout." },
];

const faqs = [
  { q: "Who can become a RizeXPay agent?",                          a: "Any Indian citizen above 18 years with a valid Aadhaar card, PAN card, and a mobile number can apply. You need a shop or a business establishment for Retailer and above tiers. Home-based agents are considered case-by-case." },
  { q: "What is the difference between a Retailer and Distributor?", a: "A Retailer directly serves end customers and earns transaction commissions. A Distributor creates and manages a network of Retailers — earning both direct commissions and a percentage of all transactions processed by their Retailers." },
  { q: "How much can I realistically earn as a Retailer?",           a: "A Retailer processing 50 transactions/day across services earns approximately ₹8,000–₹18,000/month in commissions. Active Retailers in high-demand areas (near markets, railway stations) consistently earn ₹25,000+/month." },
  { q: "Can I upgrade from Retailer to Distributor later?",          a: "Yes. Existing Retailers can upgrade to Distributor or Master Distributor by paying the difference in registration fee and completing the additional KYC. Your existing wallet balance and transaction history carry forward." },
  { q: "Are there recurring fees or monthly charges?",               a: "No. The registration fee is a one-time payment. There are no monthly fees, renewal charges, or subscription costs. You keep earning as long as you remain active." },
  { q: "What working capital do I need to start?",                   a: "Minimum recommended working capital for a Retailer is ₹5,000–₹10,000 (separate from registration fee). This is your transaction float — funds debited when you serve customers, replenished from commission earnings and top-ups." },
];

const BecomeAnAgent = () => {
  const [expanded, setExpanded] = useState<string | false>(false);

  return (
    <Box component="main">

      {/* ── HERO ─────────────────────────────────────── */}
      <Box
        component="section"
        aria-labelledby="agent-h1"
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
            <Typography sx={{ fontSize: "0.8rem", color: "#2563EB", fontWeight: 600 }}>Become an Agent</Typography>
          </Box>

          <Box sx={{ textAlign: "center", maxWidth: 720, mx: "auto" }}>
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
                Join Our Network — 5 Lakh+ Partners Strong
              </Typography>
            </Box>

            <Typography
              id="agent-h1"
              component="h1"
              sx={{
                fontSize: { xs: "2rem", md: "3rem" },
                fontWeight: 800,
                color: "#0F172A",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                mb: 2,
              }}
            >
              Become a RizeXPay Agent
              <br />
              <Box component="span" sx={{ color: "#2563EB" }}>Earn ₹40,000+/Month</Box>
            </Typography>

            <Typography
              sx={{ fontSize: "1.0625rem", color: "#475569", lineHeight: 1.75, mb: 4, maxWidth: 560, mx: "auto" }}
            >
              Join India's fastest-growing agent banking network. Offer 7 financial services
              from your existing shop. Zero technical expertise needed. Same-day activation.
              Earn commissions from your very first transaction.
            </Typography>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", justifyContent: "center", mb: 4 }}>
              {["Zero recurring fees", "Same-day activation", "Free product training", "24/7 support"].map((p) => (
                <Box key={p} sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                  <CheckIcon sx={{ fontSize: 16, color: "#10B981" }} />
                  <Typography sx={{ fontSize: "0.875rem", color: "#334155", fontWeight: 500 }}>{p}</Typography>
                </Box>
              ))}
            </Box>

            <Button
              component={Link}
              href="#tiers"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{
                bgcolor: "#2563EB", color: "#fff",
                px: 4, py: 1.6, borderRadius: "9px",
                fontWeight: 700, fontSize: "0.9375rem",
                boxShadow: "0 4px 16px rgba(37,99,235,0.28)",
                "&:hover": { bgcolor: "#1D4ED8", transform: "translateY(-1px)", boxShadow: "0 8px 24px rgba(37,99,235,0.38)" },
                transition: "all 0.2s",
              }}
            >
              Choose Your Plan
            </Button>
          </Box>
        </Container>
      </Box>

      {/* ── HOW TO JOIN ──────────────────────────────── */}
      <Box
        component="section"
        aria-labelledby="join-h2"
        sx={{ py: { xs: 7, md: 10 }, bgcolor: "#FFFFFF", borderBottom: "1px solid #E2E8F0" }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
            <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", letterSpacing: "0.1em", textTransform: "uppercase", mb: 1.5 }}>
              Process
            </Typography>
            <Typography id="join-h2" component="h2" sx={{ fontSize: { xs: "1.625rem", md: "2rem" }, fontWeight: 700, color: "#0F172A", letterSpacing: "-0.02em" }}>
              Join in 4 Simple Steps
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            {steps.map((s) => (
              <Grid item xs={12} sm={6} md={3} key={s.step}>
                <Box sx={{ bgcolor: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "12px", p: 3, height: "100%" }}>
                  <Box sx={{ width: 52, height: 52, bgcolor: s.bg, border: `1px solid ${s.border}`, borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                    {s.icon}
                  </Box>
                  <Typography aria-hidden="true" sx={{ fontSize: "2rem", fontWeight: 800, color: "#E2E8F0", lineHeight: 1, mb: 1, letterSpacing: "-0.04em" }}>
                    {s.step}
                  </Typography>
                  <Typography component="h3" sx={{ fontSize: "0.9375rem", fontWeight: 600, color: "#0F172A", mb: 0.75 }}>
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

      {/* ── TIER CARDS ───────────────────────────────── */}
      <Box
        id="tiers"
        component="section"
        aria-labelledby="tiers-h2"
        sx={{ py: { xs: 7, md: 11 }, bgcolor: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: { xs: 5, md: 8 } }}>
            <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", letterSpacing: "0.1em", textTransform: "uppercase", mb: 1.5 }}>
              Agent Tiers
            </Typography>
            <Typography id="tiers-h2" component="h2" sx={{ fontSize: { xs: "1.625rem", md: "2rem" }, fontWeight: 700, color: "#0F172A", letterSpacing: "-0.02em", mb: 1.5 }}>
              Choose the Right Partnership Level
            </Typography>
            <Typography sx={{ fontSize: "1rem", color: "#64748B", maxWidth: 480, mx: "auto", lineHeight: 1.7 }}>
              Start as a Retailer or go straight to Distributor — all paths lead to
              a profitable, scalable business.
            </Typography>
          </Box>

          <Grid container spacing={2.5} alignItems="stretch">
            {tiers.map((tier) => (
              <Grid item xs={12} md={4} key={tier.title}>
                <Box
                  sx={{
                    bgcolor: "#FFFFFF",
                    border: `1px solid ${tier.accentColor}22`,
                    borderTop: `3px solid ${tier.accentColor}`,
                    borderRadius: "14px",
                    p: { xs: 3, md: 3.5 },
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
                    transition: "transform 0.2s, box-shadow 0.2s",
                    "&:hover": { transform: "translateY(-4px)", boxShadow: "0 16px 40px rgba(0,0,0,0.10)" },
                  }}
                >
                  {/* Header */}
                  <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}>
                      <Box sx={{ width: 52, height: 52, bgcolor: tier.iconBg, border: `1px solid ${tier.iconBorder}`, borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {tier.icon}
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: "1.125rem", fontWeight: 700, color: "#0F172A", lineHeight: 1.2 }}>
                          {tier.title}
                        </Typography>
                        <Typography sx={{ fontSize: "0.8rem", color: "#64748B" }}>
                          {tier.subtitle}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ bgcolor: tier.highlightBg, border: `1px solid ${tier.accentColor}22`, borderRadius: "7px", px: 1.5, py: 0.6, display: "inline-block", mb: 2 }}>
                      <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: tier.highlightColor }}>
                        {tier.highlight}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography sx={{ fontSize: "2rem", fontWeight: 800, color: tier.accentColor, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
                        {tier.investment}
                      </Typography>
                      <Typography sx={{ fontSize: "0.78rem", color: "#94A3B8", mt: 0.25 }}>
                        {tier.investmentLabel}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Benefits */}
                  <Box sx={{ flexGrow: 1, mb: 3 }}>
                    <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", mb: 1.5 }}>
                      What You Get
                    </Typography>
                    {tier.benefits.map((b) => (
                      <Box key={b} sx={{ display: "flex", alignItems: "flex-start", gap: 1, mb: 1.1 }}>
                        <CheckIcon sx={{ fontSize: 16, color: tier.accentColor, flexShrink: 0, mt: "2px" }} />
                        <Typography sx={{ fontSize: "0.84rem", color: "#334155", lineHeight: 1.5 }}>{b}</Typography>
                      </Box>
                    ))}
                  </Box>

                  {/* CTA */}
                  <Button
                    component={Link}
                    href="/about"
                    variant="contained"
                    size="large"
                    fullWidth
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      bgcolor: tier.accentColor,
                      color: "#fff",
                      fontWeight: 700,
                      py: 1.4,
                      borderRadius: "9px",
                      "&:hover": { filter: "brightness(0.88)", transform: "translateY(-1px)" },
                      transition: "all 0.2s",
                    }}
                  >
                    {tier.cta}
                  </Button>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── PARTNER PERKS ────────────────────────────── */}
      <Box
        component="section"
        aria-labelledby="perks-h2"
        sx={{ py: { xs: 7, md: 10 }, bgcolor: "#FFFFFF", borderBottom: "1px solid #E2E8F0" }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
            <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", letterSpacing: "0.1em", textTransform: "uppercase", mb: 1.5 }}>
              Partner Benefits
            </Typography>
            <Typography id="perks-h2" component="h2" sx={{ fontSize: { xs: "1.625rem", md: "2rem" }, fontWeight: 700, color: "#0F172A", letterSpacing: "-0.02em" }}>
              Why RizeXPay is the Best Agent Platform
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            {perks.map((p) => (
              <Grid item xs={12} sm={6} md={4} key={p.title}>
                <Box sx={{ bgcolor: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "12px", p: 3, height: "100%", transition: "transform 0.2s, box-shadow 0.2s", "&:hover": { transform: "translateY(-4px)", boxShadow: "0 8px 24px rgba(0,0,0,0.08)" } }}>
                  <Box sx={{ width: 48, height: 48, bgcolor: p.bg, border: "1px solid #E2E8F0", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                    {p.icon}
                  </Box>
                  <Typography component="h3" sx={{ fontSize: "0.9375rem", fontWeight: 600, color: "#0F172A", mb: 0.75 }}>
                    {p.title}
                  </Typography>
                  <Typography sx={{ fontSize: "0.84rem", color: "#64748B", lineHeight: 1.65 }}>
                    {p.desc}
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
        aria-labelledby="agent-faq-h2"
        sx={{ py: { xs: 7, md: 10 }, bgcolor: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}
      >
        <Container maxWidth="md">
          <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
            <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", letterSpacing: "0.1em", textTransform: "uppercase", mb: 1.5 }}>
              FAQ
            </Typography>
            <Typography id="agent-faq-h2" component="h2" sx={{ fontSize: { xs: "1.625rem", md: "2rem" }, fontWeight: 700, color: "#0F172A", letterSpacing: "-0.02em" }}>
              Agent Partnership — FAQs
            </Typography>
          </Box>

          {faqs.map((faq, idx) => (
            <Accordion
              key={idx}
              expanded={expanded === `afaq-${idx}`}
              onChange={(_, isExp) => setExpanded(isExp ? `afaq-${idx}` : false)}
              disableGutters
              elevation={0}
              sx={{
                mb: 1.5,
                border: "1px solid",
                borderColor: expanded === `afaq-${idx}` ? "#BFDBFE" : "#E2E8F0",
                borderRadius: "10px !important",
                bgcolor: expanded === `afaq-${idx}` ? "#EFF6FF" : "#FFFFFF",
                "&::before": { display: "none" },
                transition: "border-color 0.2s, background 0.2s",
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "#2563EB" }} />} sx={{ px: 3, py: 0.5 }}>
                <Typography component="h3" sx={{ fontSize: "0.9375rem", fontWeight: 600, color: "#0F172A", lineHeight: 1.4, pr: 2 }}>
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
        </Container>
      </Box>

      {/* ── CTA ──────────────────────────────────────── */}
      <Box component="section" aria-label="Final CTA" sx={{ py: { xs: 7, md: 10 }, bgcolor: "#FFFFFF" }}>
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
                Your Business Starts Here
              </Typography>
              <Typography component="h2" sx={{ fontSize: { xs: "1.625rem", md: "2.25rem" }, fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.025em", lineHeight: 1.15, mb: 2 }}>
                Start Earning with RizeXPay Today
              </Typography>
              <Typography sx={{ fontSize: "1rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.7, mb: 4, maxWidth: 440, mx: "auto" }}>
                Join 5 Lakh+ agents across India. Register in 10 minutes.
                Get active today. Earn from your first transaction.
              </Typography>
              <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
                <Button
                  component={Link}
                  href="#tiers"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    bgcolor: "#2563EB", color: "#fff",
                    fontWeight: 700, px: 3.5, py: 1.5, borderRadius: "9px",
                    "&:hover": { bgcolor: "#1D4ED8", transform: "translateY(-1px)" },
                    transition: "all 0.2s",
                  }}
                >
                  Register Now
                </Button>
                <Button
                  component={Link}
                  href="/about"
                  variant="outlined"
                  size="large"
                  sx={{ color: "rgba(255,255,255,0.85)", borderColor: "rgba(255,255,255,0.25)", px: 3.5, py: 1.5, borderRadius: "9px", "&:hover": { bgcolor: "rgba(255,255,255,0.08)" } }}
                >
                  Learn More
                </Button>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default BecomeAnAgent;
