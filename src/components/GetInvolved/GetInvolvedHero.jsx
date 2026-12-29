import { Box, Typography } from "@mui/material";
import HeaderNav from "../Buttons/HeaderButtons.jsx"; // adjust path if needed
import temp_background from "../images/background/temp_background.jpg";

const GetInvolvedHero = ({ tabs, activeIndex, onChange }) => (
  <Box
    component="section"
    sx={{
      "&&": { m: 0 },
      px: { xs: 3, md: 12 },
      py: { xs: 6, md: 12 },
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 3,
      color: "#fff",
      textAlign: "center",
      backgroundImage: `
        linear-gradient(0deg, rgba(2, 21, 61, 0.7), rgba(2, 21, 61, 0.7)),
        linear-gradient(98.7deg, rgba(40, 87, 140, 0.7) 0%, rgba(70, 43, 127, 0.7) 100%),
        url(${temp_background})
      `,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <Typography
      component="h1"
      sx={{
        "&&": { m: 0, color: "#fff" },
        fontFamily: "'Open Sans', sans-serif",
        fontWeight: 600,
        fontSize: { xs: "2.25rem", md: "3rem" },
        lineHeight: 1,
      }}
    >
      Get Involved
    </Typography>

    <Typography
      sx={{
        "&&": { m: 0, color: "#fff", fontWeight: 400 },
        fontFamily: "'Roboto', sans-serif",
        fontSize: { xs: "1rem", md: "1.5rem" },
        lineHeight: 1.235,
        letterSpacing: "0.25px",
      }}
    >
      Join our community, partner on an event, or sponsor our initiatives to
      help build a more inclusive tech industry.
    </Typography>

    <Box
      sx={{
        // keep these three in one row, overriding the phone grid
        "& .ui-header-nav": { display: "flex", gap: { xs: 0.5, sm: 2 }, maxWidth: "none" },
        "@media (max-width: 599.98px)": {
          "& .ui-header-nav .ui-btn.ui-btn.ui-btn": { padding: "8px 12px" },
        },
      }}
    >
      <HeaderNav
        items={tabs}
        activeIndex={activeIndex}
        onChange={onChange}
        color="white"
        ariaLabel="Ways to get involved"
        
      />
    </Box>
  </Box>
);

export default GetInvolvedHero;