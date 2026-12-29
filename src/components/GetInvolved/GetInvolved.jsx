import { useState } from "react";
import { Box, Typography } from "@mui/material";
import GetInvolvedHero from "./GetInvolvedHero.jsx";

const TempSection = ({ title }) => (
  <Box component="section" sx={{ py: 12, px: 3, textAlign: "center" }}>
    <Typography variant="h4" component="h2">
      {title}
    </Typography>
    <Typography sx={{ mt: 2 }}>Content coming soon.</Typography>
  </Box>
);

const TABS = [
  { key: "join", label: "Join" },
  { key: "collaborate", label: "Collaborate" },
  { key: "sponsor", label: "Sponsor" },
];

const GetInvolved = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = TABS[activeIndex];

  return (
    <div className="get-involved-page page-transition">
      <GetInvolvedHero
        tabs={TABS}
        activeIndex={activeIndex}
        onChange={setActiveIndex}
      />
      <TempSection key={active.key} title={active.label} />
    </div>
  );
};

export default GetInvolved;