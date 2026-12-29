import { useState } from "react";
import { Box, Typography } from "@mui/material";
import GetInvolvedHero from "./GetInvolvedHero.jsx";

// TODO: uncomment once sections are developed
// import JoinSection from "./JoinSection.jsx";
// import CollaborateSection from "./CollaborateSection.jsx";
// import SponsorSection from "./SponsorSection.jsx";

// Placeholder temp until sections are wired up. 
const TempSection = ({ title }) => (
  <Box component="section" sx={{ py: 12, px: 3, textAlign: "center" }}>
    <Typography variant="h4" component="h2">
      {title}
    </Typography>
    <Typography sx={{ mt: 2 }}>Content coming soon.</Typography>
  </Box>
);

const TABS = [
  {
    key: "join",
    label: "Join",
    // Component: JoinSection,
  },
  {
    key: "collaborate",
    label: "Collaborate",
    // Component: CollaborateSection,
  },
  {
    key: "sponsor",
    label: "Sponsor",
    // Component: SponsorSection,
  },
];

const GetInvolved = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = TABS[activeIndex];

  // replace <TempSection/> once tabs exist and are ready to be wired. 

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