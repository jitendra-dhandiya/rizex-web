import React from "react";
import { Box, Container, Typography } from "@mui/material";

const partners = [
  { name: "NPCI",    abbr: "NPCI",    full: "National Payments Corporation of India" },
  { name: "BBPS",    abbr: "BBPS",    full: "Bharat Bill Payment System"             },
  { name: "AePS",    abbr: "AePS",    full: "Aadhaar-enabled Payment System"         },
  { name: "NSDL",    abbr: "NSDL",    full: "PAN Card Services"                      },
  { name: "Eko",     abbr: "EKO",     full: "Eko India Financial Services"           },
  { name: "IRDAI",   abbr: "IRDAI",   full: "Insurance Regulatory Authority"         },
];

const AssociationsSection = () => {
  return (
    <Box
      component="section"
      aria-label="Regulatory partners and associations"
      sx={{
        py: { xs: 5, md: 7 },
        bgcolor: "#FFFFFF",
        borderTop: "1px solid #E2E8F0",
        borderBottom: "1px solid #E2E8F0",
      }}
    >
      <Container maxWidth="lg">
        <Typography
          sx={{
            textAlign: "center",
            fontSize: "0.72rem",
            fontWeight: 700,
            color: "#94A3B8",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            mb: 4,
          }}
        >
          Regulated, Certified & Trusted By
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: { xs: 2, md: 3 },
          }}
        >
          {partners.map((p) => (
            <Box
              key={p.name}
              title={p.full}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "#F8FAFC",
                border: "1px solid #E2E8F0",
                borderRadius: "10px",
                px: { xs: 2.5, md: 3.5 },
                py: { xs: 1.75, md: 2 },
                minWidth: 100,
                transition: "border-color 0.2s, box-shadow 0.2s",
                "&:hover": {
                  borderColor: "#CBD5E1",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                },
              }}
            >
              <Typography
                aria-label={p.full}
                sx={{
                  fontSize: { xs: "0.9rem", md: "1rem" },
                  fontWeight: 700,
                  color: "#334155",
                  letterSpacing: "0.03em",
                }}
              >
                {p.abbr}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default AssociationsSection;
