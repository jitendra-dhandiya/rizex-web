"use client";
import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Tab,
  Tabs,
  TextField,
  InputAdornment,
  Divider,
  useTheme,
  useMediaQuery,
  Paper,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import WorkIcon from "@mui/icons-material/Work";
import PublicIcon from "@mui/icons-material/Public";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import SendIcon from "@mui/icons-material/Send";
import CodeIcon from "@mui/icons-material/Code";
import BrushIcon from "@mui/icons-material/Brush";
import CampaignIcon from "@mui/icons-material/Campaign";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import StorefrontIcon from "@mui/icons-material/Storefront";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMic";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import GroupsIcon from "@mui/icons-material/Groups";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import EmojiObjectsIcon from "@mui/icons-material/EmojiObjects";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import SchoolIcon from "@mui/icons-material/School";
import CelebrationIcon from "@mui/icons-material/Celebration";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import PeopleIcon from "@mui/icons-material/People";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import EmailIcon from "@mui/icons-material/Email";

const jobListings = [
  {
    id: 1,
    title: "UI/UX Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    experience: "2–4 yrs",
    description:
      "Design intuitive and delightful user experiences across mobile and web platforms with a strong focus on user research and interaction design.",
    skills: ["Figma", "User Flows", "Prototyping", "Design Systems"],
  },
  {
    id: 2,
    title: "CRM Specialist",
    department: "Marketing",
    location: "New Delhi",
    type: "Full-time",
    experience: "2–3 yrs",
    description:
      "Manage and optimize CRM platforms to enhance customer engagement, retention, and conversion through data-driven campaigns.",
    skills: ["Salesforce", "Email Marketing", "Customer Segmentation", "Automation"],
  },
  {
    id: 3,
    title: "Telecom Sales Executive",
    department: "Sales",
    location: "New Delhi",
    type: "Full-time",
    experience: "1–3 yrs",
    description:
      "Lead B2B and B2C telecom product sales by engaging clients, identifying needs, and driving revenue growth across regional markets.",
    skills: ["B2B Sales", "Customer Acquisition", "Lead Generation", "Negotiation"],
  },
  {
    id: 4,
    title: "Marketing Executive",
    department: "Marketing",
    location: "New Delhi",
    type: "Full-time",
    experience: "1–3 yrs",
    description:
      "Execute multi-channel marketing campaigns and drive brand awareness and product adoption through creative digital strategies.",
    skills: ["Campaign Management", "Content Strategy", "SEO", "Analytics"],
  },
  {
    id: 5,
    title: "Accounts & Finance Analyst",
    department: "Finance",
    location: "New Delhi",
    type: "Full-time",
    experience: "2–4 yrs",
    description:
      "Handle financial planning, reporting, and compliance while supporting budgeting, reconciliations, and internal audits.",
    skills: ["Tally", "GST Filing", "Financial Reporting", "Budgeting"],
  },
  {
    id: 6,
    title: "Insurance Advisor",
    department: "Insurance",
    location: "New Delhi",
    type: "Full-time",
    experience: "1–3 yrs",
    description:
      "Guide clients on insurance products, manage policy renewals, and ensure compliance with IRDAI standards.",
    skills: ["Risk Assessment", "Policy Sales", "Client Servicing", "IRDA Compliance"],
  },
  {
    id: 7,
    title: "Support Executive",
    department: "Support",
    location: "Remote",
    type: "Full-time",
    experience: "0–2 yrs",
    description:
      "Deliver prompt, empathetic customer support and resolve queries across digital and voice channels.",
    skills: ["Customer Service", "Ticketing Systems", "Communication", "Issue Resolution"],
  },
  {
    id: 8,
    title: "Java Full Stack Developer",
    department: "Engineering",
    location: "Jodhpur",
    type: "Full-time",
    experience: "3–6 yrs",
    description:
      "Design, develop, and maintain scalable full-stack web applications using Java, Spring Boot, and modern frontend frameworks for fintech platforms.",
    skills: ["Java", "Spring Boot", "React", "REST APIs", "SQL", "HTML/CSS"],
  },
];

const departmentIcons: Record<string, React.ReactNode> = {
  Engineering: <CodeIcon fontSize="small" />,
  Design: <BrushIcon fontSize="small" />,
  Product: <BusinessCenterIcon fontSize="small" />,
  Marketing: <CampaignIcon fontSize="small" />,
  Finance: <AccountBalanceIcon fontSize="small" />,
  Sales: <StorefrontIcon fontSize="small" />,
  Insurance: <VerifiedUserIcon fontSize="small" />,
  Support: <HeadsetMicIcon fontSize="small" />,
};

const cultureCards = [
  {
    icon: <RocketLaunchIcon sx={{ fontSize: 28, color: "#2563EB" }} />,
    bg: "#EFF6FF",
    border: "#BFDBFE",
    title: "Innovation First",
    desc: "We empower every team member to challenge the status quo and build solutions that move rural India forward.",
  },
  {
    icon: <GroupsIcon sx={{ fontSize: 28, color: "#059669" }} />,
    bg: "#ECFDF5",
    border: "#A7F3D0",
    title: "Collaborative Spirit",
    desc: "Cross-functional teams working together — engineering, sales, compliance — to deliver enterprise-grade fintech at scale.",
  },
  {
    icon: <TrendingUpIcon sx={{ fontSize: 28, color: "#7C3AED" }} />,
    bg: "#F5F3FF",
    border: "#DDD6FE",
    title: "Growth Mindset",
    desc: "Continuous learning is part of our DNA. We invest in every team member's professional and personal development.",
  },
  {
    icon: <EmojiObjectsIcon sx={{ fontSize: 28, color: "#D97706" }} />,
    bg: "#FFFBEB",
    border: "#FDE68A",
    title: "High Ownership",
    desc: "We hire adults. You'll own your domain end-to-end and see your work's direct impact on 5 Lakh+ agents across India.",
  },
];

const benefits = [
  {
    icon: <AccountBalanceIcon sx={{ fontSize: 26, color: "#2563EB" }} />,
    bg: "#EFF6FF",
    title: "Competitive Pay",
    desc: "Market-leading salary bands benchmarked against top fintech companies in India.",
  },
  {
    icon: <HealthAndSafetyIcon sx={{ fontSize: 26, color: "#059669" }} />,
    bg: "#ECFDF5",
    title: "Health Insurance",
    desc: "Comprehensive medical cover for you and your family from day one.",
  },
  {
    icon: <SchoolIcon sx={{ fontSize: 26, color: "#7C3AED" }} />,
    bg: "#F5F3FF",
    title: "Learning Budget",
    desc: "Annual stipend for courses, certifications, books, and industry conferences.",
  },
  {
    icon: <WorkIcon sx={{ fontSize: 26, color: "#D97706" }} />,
    bg: "#FFFBEB",
    title: "Flexible Work",
    desc: "Remote-first for select roles, with hybrid options at our Nagaur and Delhi offices.",
  },
  {
    icon: <CelebrationIcon sx={{ fontSize: 26, color: "#DB2777" }} />,
    bg: "#FDF2F8",
    title: "Team Events",
    desc: "Quarterly off-sites, team celebrations, and an open, inclusive culture you'll love.",
  },
  {
    icon: <TrendingUpIcon sx={{ fontSize: 26, color: "#0891B2" }} />,
    bg: "#ECFEFF",
    title: "Fast Career Growth",
    desc: "Flat hierarchies and a fast-growing company mean your career trajectory is yours to define.",
  },
];

const stats = [
  { value: "8+", label: "Open Positions" },
  { value: "100+", label: "Team Members" },
  { value: "28", label: "States Covered" },
  { value: "2018", label: "Founded" },
];

const departmentTabs = ["All", "Engineering", "Design", "Sales", "Marketing", "Finance", "Insurance", "Support"];

export default function CareersPage() {
  const [tabValue, setTabValue] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const filteredJobs = jobListings.filter((job) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      job.title.toLowerCase().includes(q) ||
      job.description.toLowerCase().includes(q) ||
      job.skills.some((s) => s.toLowerCase().includes(q));
    const dept = departmentTabs[tabValue];
    return dept === "All" ? matchesSearch : job.department === dept && matchesSearch;
  });

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <Box
        component="section"
        sx={{
          background: "linear-gradient(150deg, #F8FAFC 0%, #EFF6FF 55%, #ECFDF5 100%)",
          pt: { xs: 8, md: 11 },
          pb: { xs: 6, md: 8 },
          borderBottom: "1px solid #E2E8F0",
        }}
      >
        <Container maxWidth="lg">
          {/* Breadcrumb */}
          <Box
            component="nav"
            aria-label="breadcrumb"
            sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 4 }}
          >
            <Typography component="a" href="/" variant="caption" sx={{ color: "#64748B", textDecoration: "none", "&:hover": { color: "#2563EB" } }}>
              Home
            </Typography>
            <NavigateNextIcon sx={{ fontSize: 14, color: "#94A3B8" }} />
            <Typography variant="caption" sx={{ color: "#2563EB", fontWeight: 600 }}>
              Careers
            </Typography>
          </Box>

          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={7}>
              <Chip
                label="We're Hiring"
                size="small"
                sx={{ bgcolor: "#DCFCE7", color: "#15803D", fontWeight: 700, fontSize: "0.7rem", mb: 2, border: "1px solid #86EFAC" }}
              />
              <Typography
                component="h1"
                variant="h2"
                sx={{ fontWeight: 800, color: "#0F172A", lineHeight: 1.15, mb: 2, fontSize: { xs: "2rem", md: "2.75rem" } }}
              >
                Build the Future of{" "}
                <Box component="span" sx={{ color: "#2563EB" }}>
                  Rural India
                </Box>{" "}
                with RizeXPay
              </Typography>
              <Typography variant="h6" sx={{ color: "#475569", fontWeight: 400, lineHeight: 1.7, mb: 4, maxWidth: 560 }}>
                Join a mission-driven enterprise fintech company that is banking the unbanked — 5 Lakh+ agents, 28 states, and growing every day.
              </Typography>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Button
                  variant="contained"
                  size="large"
                  href="#open-positions"
                  sx={{ fontWeight: 700, px: 4, py: 1.5, borderRadius: 2, textTransform: "none", fontSize: "1rem", boxShadow: "0 4px 14px rgba(37,99,235,0.3)" }}
                >
                  View Open Positions
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  href="mailto:careers@rizexpay.com"
                  startIcon={<EmailIcon />}
                  sx={{ fontWeight: 600, px: 4, py: 1.5, borderRadius: 2, textTransform: "none", fontSize: "1rem", borderColor: "#CBD5E1", color: "#0F172A", "&:hover": { borderColor: "#2563EB" } }}
                >
                  Send Resume
                </Button>
              </Box>
            </Grid>

            <Grid item xs={12} md={5}>
              <Box
                sx={{
                  bgcolor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  borderRadius: 3,
                  p: 3,
                  boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                }}
              >
                <Typography variant="overline" sx={{ color: "#64748B", fontWeight: 700, fontSize: "0.65rem", letterSpacing: 1.5 }}>
                  AT A GLANCE
                </Typography>
                <Grid container spacing={2} sx={{ mt: 0.5 }}>
                  {stats.map((s) => (
                    <Grid item xs={6} key={s.label}>
                      <Box
                        sx={{
                          bgcolor: "#F8FAFC",
                          border: "1px solid #E2E8F0",
                          borderRadius: 2,
                          p: 2,
                          textAlign: "center",
                        }}
                      >
                        <Typography variant="h4" sx={{ fontWeight: 800, color: "#2563EB", lineHeight: 1 }}>
                          {s.value}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#64748B", fontWeight: 500 }}>
                          {s.label}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
                <Box sx={{ mt: 2.5, p: 2, bgcolor: "#EFF6FF", borderRadius: 2, display: "flex", alignItems: "center", gap: 1.5 }}>
                  <PeopleIcon sx={{ color: "#2563EB", fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: "#1E3A8A", fontWeight: 500 }}>
                    RBI Authorised · NPCI Certified · Est. 2018, Nagaur
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── WHY RIZEXPAY ──────────────────────────────────────── */}
      <Box component="section" sx={{ bgcolor: "#FFFFFF", py: { xs: 7, md: 9 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 6 }}>
            <Typography variant="overline" sx={{ color: "#2563EB", fontWeight: 700, fontSize: "0.7rem", letterSpacing: 2 }}>
              OUR CULTURE
            </Typography>
            <Typography component="h2" variant="h3" sx={{ fontWeight: 800, color: "#0F172A", mt: 1 }}>
              Why People Choose RizeXPay
            </Typography>
            <Typography variant="body1" sx={{ color: "#64748B", mt: 1.5, maxWidth: 500, mx: "auto" }}>
              We are not just building a product — we are building India's largest agent banking network.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {cultureCards.map((c) => (
              <Grid item xs={12} sm={6} md={3} key={c.title}>
                <Box
                  sx={{
                    bgcolor: c.bg,
                    border: `1px solid ${c.border}`,
                    borderRadius: 3,
                    p: 3,
                    height: "100%",
                  }}
                >
                  <Box sx={{ mb: 1.5 }}>{c.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: "#0F172A", mb: 1 }}>
                    {c.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#475569", lineHeight: 1.7 }}>
                    {c.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── OPEN POSITIONS ────────────────────────────────────── */}
      <Box
        component="section"
        id="open-positions"
        sx={{ bgcolor: "#F8FAFC", py: { xs: 7, md: 9 }, borderTop: "1px solid #E2E8F0", borderBottom: "1px solid #E2E8F0" }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 5 }}>
            <Typography variant="overline" sx={{ color: "#2563EB", fontWeight: 700, fontSize: "0.7rem", letterSpacing: 2 }}>
              OPEN POSITIONS
            </Typography>
            <Typography component="h2" variant="h3" sx={{ fontWeight: 800, color: "#0F172A", mt: 1 }}>
              Find Your Role
            </Typography>
            <Typography variant="body1" sx={{ color: "#64748B", mt: 1.5 }}>
              {jobListings.length} open positions across engineering, sales, finance, and more
            </Typography>
          </Box>

          {/* Search */}
          <Box sx={{ mb: 3, display: "flex", justifyContent: "center" }}>
            <TextField
              placeholder="Search by role, skill, or keyword…"
              variant="outlined"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{
                width: { xs: "100%", md: "55%" },
                bgcolor: "#FFFFFF",
                borderRadius: 2,
                "& .MuiOutlinedInput-root": { borderRadius: 2 },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "#94A3B8" }} />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Department tabs */}
          <Tabs
            value={tabValue}
            onChange={(_, v) => setTabValue(v)}
            variant={isMobile ? "scrollable" : "scrollable"}
            scrollButtons="auto"
            allowScrollButtonsMobile
            sx={{
              mb: 4,
              "& .MuiTab-root": { textTransform: "none", fontWeight: 600, fontSize: "0.85rem", minWidth: "auto", px: 2 },
              "& .MuiTabs-indicator": { bgcolor: "#2563EB", height: 3, borderRadius: 2 },
            }}
          >
            {departmentTabs.map((dept, i) => (
              <Tab key={i} label={dept} />
            ))}
          </Tabs>

          {/* Job cards */}
          <Grid container spacing={3}>
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <Grid item xs={12} md={6} lg={4} key={job.id}>
                  <Card
                    elevation={0}
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      border: "1px solid #E2E8F0",
                      borderRadius: 3,
                      bgcolor: "#FFFFFF",
                      transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
                        borderColor: "#BFDBFE",
                      },
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mb: 1.5 }}>
                        <Box sx={{ color: "#2563EB", display: "flex" }}>{departmentIcons[job.department]}</Box>
                        <Typography variant="overline" sx={{ color: "#64748B", fontWeight: 700, fontSize: "0.65rem", letterSpacing: 1 }}>
                          {job.department}
                        </Typography>
                      </Box>

                      <Typography component="h3" variant="h6" sx={{ fontWeight: 700, color: "#0F172A", mb: 1.5 }}>
                        {job.title}
                      </Typography>

                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
                        <Chip
                          size="small"
                          icon={<LocationOnIcon sx={{ fontSize: "14px !important" }} />}
                          label={job.location}
                          sx={{ bgcolor: "#EFF6FF", color: "#1E3A8A", border: "1px solid #BFDBFE", fontWeight: 600, fontSize: "0.72rem" }}
                        />
                        <Chip
                          size="small"
                          icon={<WorkIcon sx={{ fontSize: "14px !important" }} />}
                          label={job.experience}
                          sx={{ bgcolor: "#FFFBEB", color: "#92400E", border: "1px solid #FDE68A", fontWeight: 600, fontSize: "0.72rem" }}
                        />
                      </Box>

                      <Typography variant="body2" sx={{ color: "#475569", lineHeight: 1.65, mb: 2 }}>
                        {job.description.length > 110 ? job.description.slice(0, 110) + "…" : job.description}
                      </Typography>

                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                        {job.skills.map((skill, i) => (
                          <Chip
                            key={i}
                            label={skill}
                            size="small"
                            sx={{ bgcolor: "#F1F5F9", color: "#334155", fontSize: "0.72rem", fontWeight: 500, borderRadius: 1.5 }}
                          />
                        ))}
                      </Box>
                    </CardContent>

                    <Divider sx={{ borderColor: "#F1F5F9" }} />

                    <CardActions sx={{ px: 3, py: 2 }}>
                      <Button
                        variant="contained"
                        size="small"
                        href={`mailto:careers@rizexpay.com?subject=Application: ${job.title}`}
                        endIcon={<SendIcon sx={{ fontSize: 16 }} />}
                        sx={{
                          textTransform: "none",
                          fontWeight: 700,
                          fontSize: "0.82rem",
                          borderRadius: 2,
                          boxShadow: "none",
                          px: 2.5,
                          "&:hover": { boxShadow: "0 4px 14px rgba(37,99,235,0.25)" },
                        }}
                      >
                        Apply Now
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Paper
                  elevation={0}
                  sx={{ p: 5, textAlign: "center", border: "1px solid #E2E8F0", borderRadius: 3, bgcolor: "#FFFFFF" }}
                >
                  <Typography variant="h6" sx={{ color: "#0F172A", fontWeight: 600 }}>
                    No positions found
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#64748B", mt: 1 }}>
                    Try adjusting your search or browse all open positions
                  </Typography>
                  <Button
                    variant="outlined"
                    sx={{ mt: 2.5, textTransform: "none", borderRadius: 2, fontWeight: 600 }}
                    onClick={() => { setSearchTerm(""); setTabValue(0); }}
                  >
                    Clear Filters
                  </Button>
                </Paper>
              </Grid>
            )}
          </Grid>
        </Container>
      </Box>

      {/* ── BENEFITS ─────────────────────────────────────────── */}
      <Box component="section" sx={{ bgcolor: "#FFFFFF", py: { xs: 7, md: 9 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 6 }}>
            <Typography variant="overline" sx={{ color: "#2563EB", fontWeight: 700, fontSize: "0.7rem", letterSpacing: 2 }}>
              PERKS & BENEFITS
            </Typography>
            <Typography component="h2" variant="h3" sx={{ fontWeight: 800, color: "#0F172A", mt: 1 }}>
              We Take Care of Our Team
            </Typography>
            <Typography variant="body1" sx={{ color: "#64748B", mt: 1.5, maxWidth: 480, mx: "auto" }}>
              So you can focus entirely on building things that matter for millions of Indians.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {benefits.map((b) => (
              <Grid item xs={12} sm={6} md={4} key={b.title}>
                <Box
                  sx={{
                    bgcolor: b.bg,
                    border: "1px solid #E2E8F0",
                    borderRadius: 3,
                    p: 3,
                    height: "100%",
                    display: "flex",
                    gap: 2,
                  }}
                >
                  <Box sx={{ flexShrink: 0, mt: 0.25 }}>{b.icon}</Box>
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#0F172A", mb: 0.5 }}>
                      {b.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#475569", lineHeight: 1.65 }}>
                      {b.desc}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <Box component="section" sx={{ bgcolor: "#F8FAFC", py: { xs: 6, md: 8 }, borderTop: "1px solid #E2E8F0" }}>
        <Container maxWidth="md">
          <Box
            sx={{
              bgcolor: "#0F172A",
              borderRadius: 4,
              p: { xs: 4, md: 6 },
              textAlign: "center",
            }}
          >
            <Typography component="h2" variant="h4" sx={{ fontWeight: 800, color: "#FFFFFF", mb: 1.5 }}>
              Don't See the Right Role?
            </Typography>
            <Typography variant="body1" sx={{ color: "#94A3B8", mb: 4, maxWidth: 480, mx: "auto", lineHeight: 1.7 }}>
              We're always looking for talented people. Send us your resume and tell us how you'd like to contribute to RizeXPay's mission.
            </Typography>
            <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
              <Button
                variant="contained"
                size="large"
                href="mailto:careers@rizexpay.com"
                startIcon={<EmailIcon />}
                sx={{
                  fontWeight: 700,
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: "none",
                  fontSize: "1rem",
                  bgcolor: "#2563EB",
                  "&:hover": { bgcolor: "#1D4ED8" },
                  boxShadow: "0 4px 14px rgba(37,99,235,0.4)",
                }}
              >
                careers@rizexpay.com
              </Button>
              <Button
                variant="outlined"
                size="large"
                href="/about"
                endIcon={<OpenInNewIcon />}
                sx={{
                  fontWeight: 600,
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: "none",
                  fontSize: "1rem",
                  borderColor: "#334155",
                  color: "#94A3B8",
                  "&:hover": { borderColor: "#2563EB", color: "#FFFFFF" },
                }}
              >
                Learn About Us
              </Button>
            </Box>
            <Typography variant="caption" sx={{ display: "block", color: "#475569", mt: 3 }}>
              Nagaur, Rajasthan · New Delhi · Remote · <strong style={{ color: "#64748B" }}>+91-90572-11049</strong>
            </Typography>
          </Box>
        </Container>
      </Box>
    </>
  );
}
