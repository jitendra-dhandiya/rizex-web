import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link as MuiLink,
  IconButton,
} from "@mui/material";
import {
  LinkedIn as LinkedInIcon,
  Twitter as TwitterIcon,
  Instagram as InstagramIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  LocationOn as LocationIcon,
} from "@mui/icons-material";
import NextLink from "next/link";

const services = [
  { name: "AePS Banking",    href: "/services/aeps"          },
  { name: "Micro ATM",       href: "/services/m-atm"         },
  { name: "Money Transfer",  href: "/services/dmt"           },
  { name: "PAN Card",        href: "/services/pan-card"      },
  { name: "Insurance",       href: "/services/insurance"     },
  { name: "Utility Bills",   href: "/services/utility-bills" },
  { name: "Travel Services", href: "/services/travel"        },
];

const company = [
  { name: "About Us",       href: "/about"   },
  { name: "Become an Agent",href: "/agent"   },
  { name: "Careers",        href: "/careers" },
];

const legal = [
  { name: "Privacy Policy",  href: "#" },
  { name: "Terms of Service",href: "#" },
  { name: "Refund Policy",   href: "#" },
];

const LinkItem = ({ name, href }: { name: string; href: string }) => (
  <Box sx={{ mb: 1.25 }}>
    <MuiLink
      component={NextLink}
      href={href}
      sx={{
        fontSize: "0.875rem",
        color: "#94A3B8",
        fontWeight: 400,
        textDecoration: "none",
        transition: "color 0.15s",
        "&:hover": { color: "#E2E8F0" },
      }}
    >
      {name}
    </MuiLink>
  </Box>
);

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#0A1628",
        color: "#CBD5E1",
        pt: { xs: 8, md: 12 },
        pb: 4,
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 6 }}>
          {/* Brand column */}
          <Grid item xs={12} md={4}>
            {/* Logo / wordmark */}
            <Box sx={{ mb: 2 }}>
              <Typography
                component="span"
                sx={{
                  fontSize: "1.375rem",
                  fontWeight: 800,
                  color: "#FFFFFF",
                  letterSpacing: "-0.02em",
                }}
              >
                RizeX
                <Box
                  component="span"
                  sx={{ color: "#60A5FA" }}
                >
                  Pay
                </Box>
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: "0.875rem",
                color: "#64748B",
                lineHeight: 1.7,
                mb: 3,
                maxWidth: 300,
              }}
            >
              India's enterprise-grade agent banking platform — empowering
              5 Lakh+ retail partners to deliver digital financial services
              across every corner of BHARAT.
            </Typography>

            {/* Contact info */}
            {[
              {
                icon: <PhoneIcon sx={{ fontSize: 15, color: "#64748B", flexShrink: 0 }} />,
                lines: ["+91 90572 11049", "+91 94623 59939"],
              },
              {
                icon: <EmailIcon sx={{ fontSize: 15, color: "#64748B", flexShrink: 0 }} />,
                lines: ["rizexpaysolutionspvtltd@gmail.com", "hr@rizeXpay.com"],
              },
              {
                icon: <LocationIcon sx={{ fontSize: 15, color: "#64748B", flexShrink: 0 }} />,
                lines: [
                  "Back Side Of Railway Station & Dadawari,",
                  "Shree Ram Colony, Nagaur, Rajasthan 341001",
                ],
              },
            ].map((item, i) => (
              <Box key={i} sx={{ display: "flex", gap: 1.25, mb: 1.75 }}>
                <Box sx={{ mt: "2px" }}>{item.icon}</Box>
                <Box>
                  {item.lines.map((line) => (
                    <Typography
                      key={line}
                      sx={{ fontSize: "0.8rem", color: "#64748B", lineHeight: 1.55 }}
                    >
                      {line}
                    </Typography>
                  ))}
                </Box>
              </Box>
            ))}

            {/* Social icons */}
            <Box sx={{ display: "flex", gap: 1, mt: 3 }}>
              {[
                { icon: <TwitterIcon sx={{ fontSize: 18 }} />,   href: "https://x.com",               label: "Twitter"   },
                { icon: <LinkedInIcon sx={{ fontSize: 18 }} />,  href: "https://www.linkedin.com",     label: "LinkedIn"  },
                { icon: <InstagramIcon sx={{ fontSize: 18 }} />, href: "https://www.instagram.com",    label: "Instagram" },
              ].map((s) => (
                <IconButton
                  key={s.label}
                  component="a"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  size="small"
                  sx={{
                    color: "#64748B",
                    bgcolor: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    borderRadius: "8px",
                    width: 36,
                    height: 36,
                    "&:hover": {
                      color: "#E2E8F0",
                      bgcolor: "rgba(255,255,255,0.09)",
                      borderColor: "rgba(255,255,255,0.15)",
                    },
                    transition: "all 0.2s",
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Services */}
          <Grid item xs={6} sm={4} md={2.5}>
            <Typography
              sx={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                mb: 2.5,
              }}
            >
              Services
            </Typography>
            {services.map((s) => <LinkItem key={s.name} {...s} />)}
          </Grid>

          {/* Company */}
          <Grid item xs={6} sm={4} md={2}>
            <Typography
              sx={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                mb: 2.5,
              }}
            >
              Company
            </Typography>
            {company.map((c) => <LinkItem key={c.name} {...c} />)}
          </Grid>

          {/* Compliance callout */}
          <Grid item xs={12} sm={4} md={3.5}>
            <Typography
              sx={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                mb: 2.5,
              }}
            >
              Regulatory
            </Typography>
            {[
              "RBI Authorised Business Correspondent",
              "NPCI Certified Platform",
              "IRDAI Partner – Insurance Services",
              "NSDL Authorised – PAN Services",
              "BBPS – Utility Bill Payments",
            ].map((item) => (
              <Box
                key={item}
                sx={{ display: "flex", alignItems: "flex-start", gap: 1, mb: 1.25 }}
              >
                <Box
                  aria-hidden="true"
                  sx={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    bgcolor: "#10B981",
                    mt: "7px",
                    flexShrink: 0,
                  }}
                />
                <Typography sx={{ fontSize: "0.82rem", color: "#64748B", lineHeight: 1.55 }}>
                  {item}
                </Typography>
              </Box>
            ))}
          </Grid>
        </Grid>

        {/* Bottom bar */}
        <Box
          sx={{
            mt: 8,
            pt: 3,
            borderTop: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
          }}
        >
          <Typography sx={{ fontSize: "0.8rem", color: "#475569" }}>
            © {year} RizeXPay Solutions Pvt Ltd. All rights reserved.
          </Typography>

          <Box sx={{ display: "flex", gap: 2.5, flexWrap: "wrap" }}>
            {legal.map((l) => (
              <MuiLink
                key={l.name}
                component={NextLink}
                href={l.href}
                sx={{
                  fontSize: "0.8rem",
                  color: "#475569",
                  textDecoration: "none",
                  "&:hover": { color: "#94A3B8" },
                  transition: "color 0.15s",
                }}
              >
                {l.name}
              </MuiLink>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
