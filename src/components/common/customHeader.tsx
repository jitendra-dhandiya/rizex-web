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
  ThemeProvider,
  createTheme,
  alpha,
  Collapse,
  List,
  ListItem,
  Chip,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import FingerprintIcon from "@mui/icons-material/Fingerprint";
import FlightIcon from "@mui/icons-material/Flight";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import BoltIcon from "@mui/icons-material/Bolt";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import { useRouter } from "next/router";
import logo1 from "../../../public/logo-1.jpg";

// Type definitions
interface NavItem {
  id: number;
  path: string;
  label: string;
}

interface ServiceItem {
  id: number;
  label: string;
  icon: React.ReactNode;
  color: string;
  path: string;
}

interface IconContainerProps {
  color: string;
  isHovered: boolean;
}

interface ServiceTextProps {
  isHovered: boolean;
}

interface StyledAppBarProps {
  scrolled: boolean;
}

// Navigation items
const navItems: NavItem[] = [
  { id: 1, path: "/", label: "Home" },
  { id: 2, path: "/about", label: "About Us" },
  { id: 3, path: "/services", label: "Services" },
  { id: 4, path: "/careers", label: "Careers" },
  { id: 5, path: "/agent", label: "Become An Agent" },
];

// Service items with Material-UI icons and colors
const serviceItems: ServiceItem[] = [
  {
    id: 1,
    label: "Dmt",
    icon: <AttachMoneyIcon />,
    color: "#4285F4", // Google Blue
    path: "/services/dmt",
  },
  {
    id: 2,
    label: "M Atm",
    icon: <LocalAtmIcon />,
    color: "#34A853", // Google Green
    path: "/services/m-atm",
  },
  {
    id: 3,
    label: "Aeps",
    icon: <FingerprintIcon />,
    color: "#FF6B35", // Modern Orange
    path: "/services/aeps",
  },
  {
    id: 4,
    label: "Pan Card",
    icon: <CreditCardIcon />,
    color: "#00BCD4", // Cyan
    path: "/services/pan-card",
  },
  {
    id: 5,
    label: "Insurance",
    icon: <HealthAndSafetyIcon />,
    color: "#E91E63", // Pink
    path: "/services/insurance",
  },
  {
    id: 7,
    label: "Utility Bills",
    icon: <BoltIcon />,
    color: "#FFC107", // Amber
    path: "/services/utility-bills",
  },
  {
    id: 8,
    label: "Travel Services",
    icon: <FlightIcon />,
    color: "#9C27B0", // Purple
    path: "/services/travel",
  },
];

// Styled components with professional design
const StyledAppBar = styled(AppBar)<StyledAppBarProps>(
  ({ theme, scrolled }) => ({
    backgroundColor: "#ffffff", // Always white background
    backdropFilter: scrolled ? "blur(10px)" : "none",
    boxShadow: scrolled
      ? "0 8px 32px rgba(0, 0, 0, 0.1)" // Subtle shadow when scrolled
      : "0 2px 10px rgba(0, 0, 0, 0.05)", // Light shadow when not scrolled
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    borderBottom: scrolled ? "1px solid rgba(0, 0, 0, 0.1)" : "none",
  })
);

const LogoContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
  transition: "transform 0.2s ease-in-out",
  "&:hover": {
    transform: "scale(1.05)",
  },
  "& img": {
    height: "60px",
    width: "auto",
    // maxWidth: "190px",
    objectFit: "contain",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    [theme.breakpoints.down("sm")]: {
      height: "40px",
      maxWidth: "140px",
    },
  },
}));

const NavButton = styled(Button)<{ active: number }>(({ theme, active }) => ({
  color: "#1e293b", // Dark text color for white background
  fontWeight: active ? 600 : 500,
  fontSize: "0.95rem",
  marginLeft: theme.spacing(1),
  marginRight: theme.spacing(1),
  padding: "8px 16px",
  position: "relative",
  borderRadius: "8px",
  textTransform: "none",
  transition: "all 0.3s ease",
  background: active ? "rgba(59, 130, 246, 0.1)" : "transparent", // Light blue background when active
  backdropFilter: active ? "blur(10px)" : "none",
  "&:hover": {
    backgroundColor: "rgba(59, 130, 246, 0.1)", // Light blue on hover
    backdropFilter: "blur(10px)",
    transform: "translateY(-2px)",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-2px",
    left: "50%",
    transform: "translateX(-50%)",
    width: active ? "80%" : "0%",
    height: "2px",
    backgroundColor: "#3b82f6", // Blue underline
    borderRadius: "2px",
    transition: "width 0.3s ease-in-out",
  },
  "&:hover::after": {
    width: "80%",
  },
}));

const IconContainer = styled(Box)<IconContainerProps>(
  ({ theme, color, isHovered }) => ({
    width: "56px",
    height: "56px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "12px",
    border: isHovered ? `2px solid ${color}` : "2px solid transparent",
    backgroundColor: isHovered ? alpha(color, 0.1) : color,
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    marginBottom: "12px",
    position: "relative",
    overflow: "hidden",
    "&:hover": {
      transform: "translateY(-4px) scale(1.05)",
      boxShadow: `0 8px 25px ${alpha(color, 0.4)}`,
    },
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: "-100%",
      width: "100%",
      height: "100%",
      transition: "left 0.5s",
    },
    "&:hover::before": {
      left: "100%",
    },
  })
);

const ServiceText = styled(Typography)<ServiceTextProps>(
  ({ theme, isHovered }) => ({
    marginTop: "8px",
    fontSize: "0.875rem",
    fontWeight: 600,
    textAlign: "center",
    color: isHovered ? theme.palette.primary.main : theme.palette.text.primary,
    transition: "color 0.3s ease-in-out",
  })
);

const ServiceItemBox = styled(Box)(({ theme }) => ({
  width: "max-content",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  margin: "12px",
  padding: "16px 12px",
  borderRadius: "16px",
  cursor: "pointer",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:hover": {
    transform: "translateY(-8px)",
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
  },
}));

const MobileServiceItem = styled(ListItem)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(2, 1.5),
  borderRadius: "8px",
  margin: "4px 8px",
  cursor: "pointer",
  transition: "all 0.2s ease",
  "&:hover": {
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
    transform: "translateX(8px)",
  },
  "&:last-child": {
    borderBottom: "none",
  },
}));

const LoginChip = styled(Chip)(({ theme }) => ({
  backgroundColor: "#10B981",
  color: "#FFFFFF",
  fontWeight: 600,
  fontSize: "0.875rem",
  borderRadius: "24px",
  padding: "8px 4px",
  boxShadow: "0 4px 14px rgba(16, 185, 129, 0.4)",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  "& .MuiChip-label": {
    padding: "8px 20px",
    [theme.breakpoints.down("sm")]: {
      padding: "6px 16px",
      fontSize: "0.8rem",
    },
  },
  "&:hover": {
    backgroundColor: "#059669",
    boxShadow: "0 6px 20px rgba(16, 185, 129, 0.5)",
    transform: "translateY(-2px)",
  },
  "&:active": {
    transform: "translateY(0px)",
  },
}));

const ServiceMenuContainer = styled(Box)(({ theme }) => ({
  background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
  borderRadius: "16px",
  padding: theme.spacing(3),
  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  backdropFilter: "blur(20px)",
}));

const ServiceMenuHeader = styled(Box)(({ theme }) => ({
  background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
  borderRadius: "12px",
  padding: "12px 24px",
  textAlign: "center",
  marginBottom: theme.spacing(3),
  boxShadow: "0 4px 20px rgba(59, 130, 246, 0.3)",
}));

const CustomHeader = () => {
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [activeItem, setActiveItem] = useState<number>(1);
  const [hoveredServiceItem, setHoveredServiceItem] = useState<number | null>(
    null
  );
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState<HTMLElement | null>(
    null
  );
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState<boolean>(false);

  // Effect to handle scroll
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]);

  // Create theme with enhanced colors
  const theme = createTheme({
    palette: {
      mode: "light",
      primary: {
        main: "#3b82f6",
        light: "#60a5fa",
        dark: "#1d4ed8",
      },
      secondary: {
        main: "#8b5cf6",
        light: "#a78bfa",
        dark: "#7c3aed",
      },
      background: {
        default: "#f8fafc",
        paper: "#ffffff",
      },
      text: {
        primary: "#1e293b",
        secondary: "#64748b",
      },
    },
    typography: {
      fontFamily: "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif",
    },
  });

  const handleServiceMenuOpen = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    setAnchorEl(event.currentTarget);
    setIsDropdownOpen(true);
  };

  const handleServiceMenuClose = () => {
    setAnchorEl(null);
    setIsDropdownOpen(false);
  };

  const handleMobileMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null);
    setMobileServicesOpen(false);
  };

  const handleMobileServiceClick = (path: string) => {
    router.push(path);
    handleMobileMenuClose();
  };

  const toggleMobileServices = () => {
    setMobileServicesOpen(!mobileServicesOpen);
  };

  // Fixed function to determine if menu item should be active
  const getActiveClass = (path: string, label?: string) => {
    const currentPath = router.asPath;

    // Special handling for Services menu - check if current path starts with /services
    if (label === "Services") {
      return currentPath.startsWith("/services") ? 1 : 0;
    }

    // For other menu items, use exact match
    return currentPath === path ? 1 : 0;
  };

  const handleLoginClick = () => {
    window.open("https://bc.rizingpay.com/users_login", "_blank");
  };

  const handleLogoClick = () => {
    router.push("/");
  };

  // Remove the useEffect that was interfering - we don't need it with the new approach
  // The getActiveClass function handles everything we need

  return (
    <ThemeProvider theme={theme}>
      <StyledAppBar position="fixed" scrolled={scrolled}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 70 } }}>
            {/* Logo */}
            <LogoContainer onClick={handleLogoClick}>
              <img src={logo1.src} alt="RizeXPay Solutions" />
            </LogoContainer>

            {/* Desktop Navigation */}
            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", md: "flex" },
                justifyContent: "center",
                ml: 4,
              }}
            >
              {navItems.map((item) =>
                item.label === "Services" ? (
                  <Box key={item.id}>
                    <NavButton
                      active={getActiveClass(item.path, item.label)} // Pass the label for Services
                      aria-controls="services-menu"
                      aria-haspopup="true"
                      onClick={handleServiceMenuOpen}
                      onMouseEnter={handleServiceMenuOpen}
                      endIcon={
                        <KeyboardArrowDownIcon
                          sx={{
                            transform: isDropdownOpen
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                            transition:
                              "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                          }}
                        />
                      }
                    >
                      {item.label}
                    </NavButton>
                    <Menu
                      id="services-menu"
                      anchorEl={anchorEl}
                      open={isDropdownOpen}
                      onClose={handleServiceMenuClose}
                      MenuListProps={{
                        onMouseLeave: handleServiceMenuClose,
                      }}
                      sx={{
                        "& .MuiPaper-root": {
                          width: 650,
                          mt: 1.5,
                          borderRadius: 3,
                          border: "none",
                          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                          overflow: "visible",
                        },
                      }}
                      PaperProps={{
                        elevation: 0,
                        sx: { p: 0 },
                      }}
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "center",
                      }}
                      transformOrigin={{
                        vertical: "top",
                        horizontal: "center",
                      }}
                    >
                      <ServiceMenuContainer>
                        <ServiceMenuHeader>
                          <Typography
                            variant="h6"
                            sx={{
                              color: "#ffffff",
                              fontWeight: 700,
                              letterSpacing: "0.5px",
                            }}
                          >
                            Our Services
                          </Typography>
                        </ServiceMenuHeader>

                        <Grid container spacing={2} justifyContent="center">
                          {serviceItems.map((service: any) => (
                            <Grid item key={service.id}>
                              <ServiceItemBox
                                onMouseEnter={() =>
                                  setHoveredServiceItem(service.id)
                                }
                                onMouseLeave={() => setHoveredServiceItem(null)}
                                onClick={() => {
                                  router.push(service.path);
                                  setIsDropdownOpen(false);
                                }}
                              >
                                <IconContainer
                                  isHovered={hoveredServiceItem === service.id}
                                  color={service.color}
                                >
                                  {React.cloneElement(service.icon, {
                                    sx: {
                                      color:
                                        hoveredServiceItem === service.id
                                          ? service.color
                                          : theme.palette.common.white,
                                      fontSize: "1.75rem",
                                    },
                                  })}
                                </IconContainer>
                                <ServiceText
                                  isHovered={hoveredServiceItem === service.id}
                                >
                                  {service.label}
                                </ServiceText>
                              </ServiceItemBox>
                            </Grid>
                          ))}
                        </Grid>
                      </ServiceMenuContainer>
                    </Menu>
                  </Box>
                ) : (
                  <NavButton
                    key={item.id}
                    active={getActiveClass(item.path)} // Regular items don't need label
                    onClick={() => {
                      router.push(item.path);
                      setActiveItem(item.id);
                    }}
                  >
                    {item.label}
                  </NavButton>
                )
              )}
            </Box>

            {/* Login Button for Desktop */}
            <Box sx={{ display: { xs: "none", md: "flex" } }}>
              <LoginChip
                label="Login"
                // onClick={handleLoginClick}
              />
            </Box>

            {/* Mobile Menu Button */}
            <Box sx={{ display: { md: "none" }, ml: "auto" }}>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleMobileMenuOpen}
                sx={{
                  color: "#1e293b", // Dark color for white background
                  "&:hover": {
                    backgroundColor: "rgba(59, 130, 246, 0.1)", // Light blue hover
                  },
                }}
              >
                <MenuIcon />
              </IconButton>
            </Box>

            {/* Mobile Menu */}
            <Menu
              anchorEl={mobileMenuAnchor}
              open={Boolean(mobileMenuAnchor)}
              onClose={handleMobileMenuClose}
              sx={{
                display: { xs: "block", md: "none" },
                "& .MuiPaper-root": {
                  width: "85vw",
                  maxWidth: 320,
                  borderRadius: "12px",
                  background:
                    "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                },
              }}
            >
              {/* Login Button in Mobile Menu */}
              <MenuItem
                onClick={() => {
                  // handleLoginClick();
                  handleMobileMenuClose();
                }}
                sx={{
                  background: "linear-gradient(135deg, #10B981, #059669)",
                  color: "white",
                  margin: "12px",
                  borderRadius: "8px",
                  fontWeight: 600,
                  "&:hover": {
                    background: "linear-gradient(135deg, #059669, #047857)",
                  },
                }}
              >
                <Typography
                  sx={{ width: "100%", textAlign: "center", fontWeight: 600 }}
                >
                  Login
                </Typography>
              </MenuItem>

              {navItems.map((item) =>
                item.label === "Services" ? (
                  <Box key={item.id}>
                    <MenuItem
                      onClick={toggleMobileServices}
                      sx={{
                        color: theme.palette.text.primary,
                        fontWeight: 500,
                        mx: 1,
                        borderRadius: "8px",
                        "&:hover": {
                          backgroundColor: alpha(
                            theme.palette.primary.main,
                            0.1
                          ),
                        },
                      }}
                    >
                      <Typography fontWeight={500}>{item.label}</Typography>
                      <Box sx={{ flexGrow: 1 }} />
                      <KeyboardArrowDownIcon
                        sx={{
                          transform: mobileServicesOpen
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                          transition: "transform 0.3s",
                        }}
                      />
                    </MenuItem>
                    <Collapse
                      in={mobileServicesOpen}
                      timeout="auto"
                      unmountOnExit
                    >
                      <List component="div" disablePadding>
                        {serviceItems.map((service: any) => (
                          <MobileServiceItem
                            key={service.id}
                            onClick={() =>
                              handleMobileServiceClick(service.path)
                            }
                            sx={{ pl: 3 }}
                          >
                            <Box
                              sx={{
                                width: 36,
                                height: 36,
                                borderRadius: "10px",
                                backgroundColor: service.color,
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                mr: 2,
                                boxShadow: `0 2px 8px ${alpha(
                                  service.color,
                                  0.3
                                )}`,
                              }}
                            >
                              {React.cloneElement(service.icon, {
                                sx: { color: "white", fontSize: "1.3rem" },
                              })}
                            </Box>
                            <Typography fontWeight={500}>
                              {service.label}
                            </Typography>
                            <Box sx={{ flexGrow: 1 }} />
                            <KeyboardArrowRightIcon
                              fontSize="small"
                              sx={{ color: theme.palette.text.secondary }}
                            />
                          </MobileServiceItem>
                        ))}
                      </List>
                    </Collapse>
                  </Box>
                ) : (
                  <MenuItem
                    key={item.id}
                    onClick={() => {
                      router.push(item.path);
                      handleMobileMenuClose();
                    }}
                    sx={{
                      color: theme.palette.text.primary,
                      fontWeight: 500,
                      mx: 1,
                      borderRadius: "8px",
                      "&:hover": {
                        backgroundColor: alpha(theme.palette.primary.main, 0.1),
                      },
                    }}
                  >
                    <Typography fontWeight={500}>{item.label}</Typography>
                  </MenuItem>
                )
              )}
            </Menu>
          </Toolbar>
        </Container>
      </StyledAppBar>
      {/* Add toolbar placeholder to prevent content from hiding behind AppBar */}
      <Toolbar sx={{ minHeight: { xs: 64, md: 70 } }} />
    </ThemeProvider>
  );
};

export default CustomHeader;
