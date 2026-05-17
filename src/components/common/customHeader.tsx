import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Grid,
  Box,
  Container,
  Collapse,
  List,
  ListItem,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import FingerprintIcon from "@mui/icons-material/Fingerprint";
import FlightIcon from "@mui/icons-material/Flight";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import BoltIcon from "@mui/icons-material/Bolt";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import { useRouter } from "next/router";

interface NavItem  { id: number; path: string; label: string }
interface ServiceItem { id: number; label: string; icon: React.ReactNode; color: string; path: string }
interface StyledBarProps { scrolled: number }

const navItems: NavItem[] = [
  { id: 1, path: "/",        label: "Home"           },
  { id: 2, path: "/about",   label: "About Us"       },
  { id: 3, path: "/services",label: "Services"       },
  { id: 4, path: "/careers", label: "Careers"        },
  { id: 5, path: "/agent",   label: "Become An Agent"},
];

const serviceItems: ServiceItem[] = [
  { id: 1, label: "Money Transfer", icon: <AttachMoneyIcon />,     color: "#2563EB", path: "/services/dmt"           },
  { id: 2, label: "Micro ATM",      icon: <LocalAtmIcon />,        color: "#059669", path: "/services/m-atm"         },
  { id: 3, label: "AePS Banking",   icon: <FingerprintIcon />,     color: "#7C3AED", path: "/services/aeps"          },
  { id: 4, label: "PAN Card",       icon: <CreditCardIcon />,      color: "#D97706", path: "/services/pan-card"      },
  { id: 5, label: "Insurance",      icon: <HealthAndSafetyIcon />, color: "#DB2777", path: "/services/insurance"     },
  { id: 6, label: "Utility Bills",  icon: <BoltIcon />,            color: "#0891B2", path: "/services/utility-bills" },
  { id: 7, label: "Travel",         icon: <FlightIcon />,          color: "#EA580C", path: "/services/travel"        },
];

const StyledAppBar = styled(AppBar)<StyledBarProps>(({ scrolled }) => ({
  backgroundColor: "#FFFFFF",
  boxShadow: scrolled
    ? "0 1px 0 #E2E8F0, 0 4px 16px rgba(0,0,0,0.06)"
    : "0 1px 0 #E2E8F0",
  transition: "box-shadow 0.3s ease",
}));

const NavBtn = styled(Button)<{ active: number }>(({ active }) => ({
  color: active ? "#0F172A" : "#475569",
  fontWeight: active ? 600 : 500,
  fontSize: "0.875rem",
  padding: "6px 14px",
  borderRadius: "6px",
  textTransform: "none",
  letterSpacing: 0,
  background: "transparent",
  position: "relative",
  transition: "color 0.15s, background 0.15s",
  "&:hover": {
    color: "#0F172A",
    background: "#F1F5F9",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 2,
    left: "50%",
    transform: "translateX(-50%)",
    width: active ? "20px" : 0,
    height: "2px",
    borderRadius: "2px",
    backgroundColor: "#2563EB",
    transition: "width 0.2s ease",
  },
}));

const CustomHeader = () => {
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [mobileAnchor, setMobileAnchor] = useState<HTMLElement | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (path: string, label?: string) => {
    const cur = router.asPath;
    if (label === "Services") return cur.startsWith("/services") ? 1 : 0;
    return cur === path ? 1 : 0;
  };

  const closeAll = () => {
    setAnchorEl(null);
    setMobileAnchor(null);
    setMobileServicesOpen(false);
  };

  return (
    <>
      <StyledAppBar position="fixed" scrolled={scrolled ? 1 : 0} elevation={0}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 60, md: 66 }, gap: 2 }}>
            {/* Wordmark logo */}
            <Box
              onClick={() => router.push("/")}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && router.push("/")}
              aria-label="RizeXPay home"
              sx={{
                cursor: "pointer",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "1.25rem",
                  fontWeight: 800,
                  color: "#0F172A",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                }}
              >
                RizeX
                <Box component="span" sx={{ color: "#2563EB" }}>Pay</Box>
              </Typography>
            </Box>

            {/* Desktop nav — centred */}
            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", md: "flex" },
                justifyContent: "center",
                gap: 0.5,
              }}
            >
              {navItems.map((item) =>
                item.label === "Services" ? (
                  <Box key={item.id} sx={{ position: "relative" }}>
                    <NavBtn
                      active={isActive(item.path, item.label)}
                      onClick={(e) => setAnchorEl(anchorEl ? null : e.currentTarget)}
                      endIcon={
                        <KeyboardArrowDownIcon
                          sx={{
                            fontSize: "1rem !important",
                            transition: "transform 0.2s",
                            transform: anchorEl ? "rotate(180deg)" : "none",
                          }}
                        />
                      }
                    >
                      {item.label}
                    </NavBtn>

                    <Menu
                      anchorEl={anchorEl}
                      open={Boolean(anchorEl)}
                      onClose={() => setAnchorEl(null)}
                      elevation={0}
                      sx={{
                        "& .MuiPaper-root": {
                          mt: 0.75,
                          borderRadius: "12px",
                          border: "1px solid #E2E8F0",
                          boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
                          minWidth: 640,
                          p: 2,
                        },
                      }}
                      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                      transformOrigin={{ vertical: "top", horizontal: "center" }}
                    >
                      {/* Dropdown header */}
                      <Box sx={{ px: 1, pb: 1.5, mb: 1, borderBottom: "1px solid #F1F5F9" }}>
                        <Typography
                          sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#94A3B8", letterSpacing: "0.08em", textTransform: "uppercase" }}
                        >
                          Financial Services
                        </Typography>
                      </Box>

                      <Grid container columns={7}>
                        {serviceItems.map((s) => (
                          <Grid item xs={1} key={s.id}>
                            <Box
                              onClick={() => { router.push(s.path); setAnchorEl(null); }}
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                textAlign: "center",
                                p: 1.5,
                                borderRadius: "8px",
                                cursor: "pointer",
                                transition: "background 0.15s",
                                "&:hover": { background: "#F8FAFC" },
                              }}
                            >
                              <Box
                                aria-hidden="true"
                                sx={{
                                  width: 44,
                                  height: 44,
                                  borderRadius: "10px",
                                  bgcolor: alpha(s.color, 0.1),
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  color: s.color,
                                  mb: 1,
                                }}
                              >
                                {React.cloneElement(s.icon as React.ReactElement<{ sx?: object }>, { sx: { fontSize: 22 } })}
                              </Box>
                              <Typography sx={{ fontSize: "0.76rem", fontWeight: 500, color: "#334155", lineHeight: 1.3 }}>
                                {s.label}
                              </Typography>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>
                    </Menu>
                  </Box>
                ) : (
                  <NavBtn
                    key={item.id}
                    active={isActive(item.path)}
                    onClick={() => router.push(item.path)}
                  >
                    {item.label}
                  </NavBtn>
                )
              )}
            </Box>

            {/* Desktop CTA */}
            <Box sx={{ display: { xs: "none", md: "flex" }, flexShrink: 0 }}>
              <Button
                onClick={() => router.push("/agent")}
                variant="contained"
                size="small"
                sx={{
                  bgcolor: "#2563EB",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "0.8125rem",
                  px: 2.25,
                  py: 0.875,
                  borderRadius: "7px",
                  "&:hover": { bgcolor: "#1D4ED8" },
                }}
              >
                Partner With Us
              </Button>
            </Box>

            {/* Mobile hamburger */}
            <Box sx={{ display: { md: "none" }, ml: "auto" }}>
              <IconButton
                aria-label="Open navigation"
                onClick={(e) => setMobileAnchor(e.currentTarget)}
                size="small"
                sx={{ color: "#334155" }}
              >
                <MenuIcon />
              </IconButton>
            </Box>

            {/* Mobile menu */}
            <Menu
              anchorEl={mobileAnchor}
              open={Boolean(mobileAnchor)}
              onClose={closeAll}
              elevation={0}
              sx={{
                display: { xs: "block", md: "none" },
                "& .MuiPaper-root": {
                  width: "88vw",
                  maxWidth: 340,
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
                  mt: 0.5,
                  p: 1,
                },
              }}
            >
              {navItems.map((item) =>
                item.label === "Services" ? (
                  <Box key={item.id}>
                    <MenuItem
                      onClick={() => setMobileServicesOpen((v) => !v)}
                      sx={{ borderRadius: "8px", fontWeight: 500, fontSize: "0.9rem", color: "#0F172A" }}
                    >
                      {item.label}
                      <Box sx={{ flexGrow: 1 }} />
                      <KeyboardArrowDownIcon
                        sx={{
                          fontSize: 18,
                          transition: "transform 0.2s",
                          transform: mobileServicesOpen ? "rotate(180deg)" : "none",
                          color: "#94A3B8",
                        }}
                      />
                    </MenuItem>
                    <Collapse in={mobileServicesOpen} timeout="auto" unmountOnExit>
                      <List disablePadding sx={{ pl: 1 }}>
                        {serviceItems.map((s) => (
                          <ListItem
                            key={s.id}
                            onClick={() => { router.push(s.path); closeAll(); }}
                            sx={{
                              borderRadius: "8px",
                              cursor: "pointer",
                              py: 1,
                              px: 1.5,
                              "&:hover": { bgcolor: "#F8FAFC" },
                            }}
                          >
                            <Box
                              aria-hidden="true"
                              sx={{
                                width: 32,
                                height: 32,
                                borderRadius: "8px",
                                bgcolor: alpha(s.color, 0.1),
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: s.color,
                                mr: 1.5,
                                flexShrink: 0,
                              }}
                            >
                              {React.cloneElement(s.icon as React.ReactElement<{ sx?: object }>, { sx: { fontSize: 17 } })}
                            </Box>
                            <Typography sx={{ fontSize: "0.875rem", fontWeight: 500, color: "#334155" }}>
                              {s.label}
                            </Typography>
                            <Box sx={{ flexGrow: 1 }} />
                            <KeyboardArrowRightIcon sx={{ fontSize: 16, color: "#CBD5E1" }} />
                          </ListItem>
                        ))}
                      </List>
                    </Collapse>
                  </Box>
                ) : (
                  <MenuItem
                    key={item.id}
                    onClick={() => { router.push(item.path); closeAll(); }}
                    sx={{
                      borderRadius: "8px",
                      fontSize: "0.9rem",
                      fontWeight: isActive(item.path) ? 600 : 500,
                      color: isActive(item.path) ? "#2563EB" : "#0F172A",
                    }}
                  >
                    {item.label}
                  </MenuItem>
                )
              )}

              {/* Mobile CTA */}
              <Box sx={{ p: 1, pt: 0.5, mt: 0.5, borderTop: "1px solid #F1F5F9" }}>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => { router.push("/agent"); closeAll(); }}
                  sx={{
                    bgcolor: "#2563EB",
                    color: "#fff",
                    fontWeight: 600,
                    py: 1.1,
                    borderRadius: "8px",
                    "&:hover": { bgcolor: "#1D4ED8" },
                  }}
                >
                  Become an Agent
                </Button>
              </Box>
            </Menu>
          </Toolbar>
        </Container>
      </StyledAppBar>

      {/* Spacer under fixed bar */}
      <Toolbar sx={{ minHeight: { xs: 60, md: 66 } }} />
    </>
  );
};

export default CustomHeader;
