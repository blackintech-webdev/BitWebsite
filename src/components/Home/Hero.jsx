import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import Button from "../Buttons/Button";
import logo from "../images/icons/logo.png"; // use the logo without the tagline
import temp_background from "../images/background/temp_background.jpg";

const Hero = () => (
  <Box
    component="section"
    sx={{
      width: "100%",
      "&&": { m: 0 },
      backgroundImage: `
        linear-gradient(0deg, rgba(2, 21, 61, 0.7), rgba(2, 21, 61, 0.7)),
        linear-gradient(97.09deg, rgba(70, 43, 127, 0.7) 0%, rgba(4, 151, 175, 0.7) 100%),
        url(${temp_background})
      `,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <Box
      sx={{
        maxWidth: 904, // 856px of content + padding
        minHeight: { md: 682 },
        mx: "auto",
        px: 3,
        py: { xs: 6, md: 8 },
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <Box
        component="img"
        src={logo}
        alt="BiT logo"
        sx={{
          width: { xs: 180, md: 220 },
          height: "auto",
          mb: { xs: 3, md: 4 },
        }}
      />

      <Typography
        component="h1"
        sx={{
          fontFamily: "'Open Sans', sans-serif",
          fontWeight: 700,
          fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
          lineHeight: 1.2,
        }}
      >
        Black in Tech
      </Typography>

      <Typography
        component="p"
        sx={{
          mt: 1.5,
          fontFamily: "'Open Sans', sans-serif",
          fontWeight: 600,
          fontSize: { xs: "1.125rem", sm: "1.375rem", md: "1.625rem" },
          lineHeight: 1.4,
          letterSpacing: "0.5px",
        }}
      >
        Community. Confidence. Competence.
      </Typography>

      <Typography
        sx={{
          mt: { xs: 4, md: 9 },
          fontFamily: "'Roboto', sans-serif",
          fontSize: { xs: "1rem", md: "1.25rem" },
          lineHeight: 1.25,
          textAlign: { xs: "center", md: "left" },
          "&&": { fontWeight: 400 },
          "& strong": { fontWeight: 700 },
        }}
      >
        Founded in 2025, we are a team at UCI committed to{" "}
        <strong>
          building a community where minorities in tech collaborate, innovate,
          and excel.
        </strong>{" "}
        We partner with organizations and companies to provide resources and
        opportunities for students who are interested in pursuing careers in
        technology spaces.
      </Typography>

      <Box
        sx={{
          mt: { xs: 4, md: 6 },
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 2.5,
          "& .ui-btn": {
            textDecoration: "none",
            "@media (max-width: 599.98px)": {
              padding: "8px 16px",
              fontSize: "13px",
              lineHeight: "24px", // about 42px tall with the border
              borderRadius: "12px",
            },
          },
        }}
      >
        <Button as={Link} to="/get-involved" color="white" variant="filled">
          Get Involved
        </Button>
        <Button as={Link} to="/about" color="white" variant="outline">
          Learn More
        </Button>
      </Box>
    </Box>
  </Box>
);

export default Hero;
