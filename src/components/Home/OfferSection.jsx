import { Box, Typography } from "@mui/material";
import Button from "../Buttons/Button";
import ResourceCarousel from "./ResourceCarousel";
import HeaderNav from "../Buttons/HeaderButtons";
import useAutoCycle from "./useAutoCycle";
import { Link } from "react-router-dom";

const NAVY = "#02153D";

// Fill each `items` array with { id, shortTitle, caption, image } to replace the placeholders.
const DEFAULT_TABS = [
  {
    key: "networking-events",
    label: "Networking Events",
    description:
      "Utilize our networking events to create and build connections with industry professionals and peers.",
    items: [
      {
        id: "networking-1",
        shortTitle: "AfroTech",
        caption: "Attend a conference focused on Black professionals in tech.",
        image: "/images/offer-section/networking-1.jpg",
      },
      {
        id: "networking-2",
        shortTitle: "Networking Night",
        caption: "Connect and build relationships with alumni in industry.",
        image: "/images/offer-section/networking-2.jpg",
      },
      {
        id: "networking-3",
        shortTitle: "FAANG Networking Dinner",
        caption: "Network with professionals from top tech companies.",
        image: "/images/offer-section/networking-3.jpg",
      },
      {
        id: "networking-4",
        shortTitle: "AI Leadership Dinner",
        caption: "Connect and discuss AI with leaders in the field.",
        image: "/images/offer-section/networking-4.jpg",
      },
    ],
  },
  {
    key: "speaker-panels",
    label: "Speaker Panels",
    description:
      "Join us for various speaker panels covering diverse topics in the field of technology.",
    items: [
      {
        id: "panels-1",
        shortTitle: "Diversifying Design & Tech",
        caption:
          "Learn how underrepresented voices are heard in design & tech.",
        image: "/images/offer-section/panels-1.jpg",
      },
      {
        id: "panels-2",
        shortTitle: "Tech Talk: Ideas to Impact",
        caption: "Speakers share how they became founders of their companies.",
        image: "/images/offer-section/panels-2.jpg",
      },
      {
        id: "panels-3",
        shortTitle: "WICS x BiT Intern Panel",
        caption: "WICS and BiT interns share their experiences and insights.",
        image: "/images/offer-section/panels-3.jpg",
      },
      {
        id: "panels-4",
        shortTitle: "Women in Tech Panel",
        caption:
          "Learn about experiences in the tech industry from women leaders.",
        image: "/images/offer-section/panels-4.jpg",
      },
    ],
  },
  {
    key: "company-tours",
    label: "Company Tours",
    description:
      "Participate in exclusive company tours to get a behind-the-scenes look at top tech companies.",
    items: [
      {
        id: "tours-1",
        shortTitle: "Obsidian Entertainment Tour",
        caption: "Gain a behind-the-scenes look at a leading studio in the industry.",
        image: "/images/offer-section/tours-1.jpg",
      },
      {
        id: "tours-2",
        shortTitle: "Google Office Tour",
        caption: "Take an exclusive look at Google's corporate office in LA.",
        image: "/images/offer-section/tours-2.jpg",
      },
      {
        id: "tours-3",
        shortTitle: "CoStar Group Office Tour",
        caption: "See how CoStar Group's Irvine Office operates.",
        image: "/images/offer-section/tours-3.jpg",
      },
      {
        id: "tours-4",
        shortTitle: "Edwards Lifesciences Tour",
        caption: "Tour around Edwards Lifesciences' facilities.",
        image: "/images/offer-section/tours-4.jpg",
      },
    ],
  },
  {
    key: "workshops",
    label: "Workshops",
    description:
      "Hosted during the academic quarter, join us for engaging workshops to level up your skills, network with others, and grow as a tech innovator.",
    items: [
      {
        id: "workshops-1",
        shortTitle: "Build a Website Workshop",
        caption: "Learn to build a website from scratch.",
        image: "/images/offer-section/workshops-1.jpg",
      },
      {
        id: "workshops-2",
        shortTitle: "LinkedIn Workshop",
        caption: "Optimize your LinkedIn profile for better visibility.",
        image: "/images/offer-section/workshops-2.jpg",
      },
      {
        id: "workshops-3",
        shortTitle: "Resume Building",
        caption: "Create a compelling resume that stands out.",
        image: "/images/offer-section/workshops-3.jpg",
      },
      {
        id: "workshops-4",
        shortTitle: "Intro to Machine Learning",
        caption: "Understand the fundamentals of machine learning.",
        image: "/images/offer-section/workshops-4.jpg",
      },
    ],
  },
  {
    key: "career-development",
    label: "Career Development",
    description:
      "Enhance your career in tech by building relevant skills, experience, and connections with us.",
    items: [
      {
        id: "career-1",
        shortTitle: "Break the Code",
        caption: "Attend our project workshops to learn how to use software tools.",
        image: "/images/offer-section/career-1.jpg",
      },
      {
        id: "career-2",
        shortTitle: "UI / UX Tips & Tricks",
        caption: "Learn advice on improving your UI and UX skills.",
        image: "/images/offer-section/career-2.jpg",
      },
      {
        id: "career-3",
        shortTitle: "AI For Productivity",
        caption: "Explore how AI tools can boost your day-to-day productivity.",
        image: "/images/offer-section/career-3.jpg",
      },
      {
        id: "career-4",
        shortTitle: "Product Management Deep Dive",
        caption: "Gain insights into product management strategies.",
        image: "/images/offer-section/career-4.jpg",
      },
    ],
  },
];

export default function OfferSection({
  tabs = DEFAULT_TABS,
  ctaLabel = "See All Opportunities",
  ctaHref = "/events",
}) {
  const { active, select } = useAutoCycle(tabs.length, 7500);
  const current = tabs[active];

  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        m: 0,
        boxSizing: "border-box",
        background: "#FCFCFC",
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 4 },
        textAlign: "center",
      }}
    >
      <Typography
        variant="h2"
        component="h2"
        sx={{
          "&&": {
            m: 0,
            fontFamily: "'Open Sans', sans-serif",
            fontWeight: 600,
            fontSize: { xs: "2rem", md: "32px" },
            lineHeight: "120%",
            letterSpacing: "0.64px",
            color: "#02153D",
          },
        }}
      >
        WHAT WE OFFER
      </Typography>

      {/* Tabs: 40px below heading, 48px above carousel (Figma) */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: { xs: 3, md: 5 },
          mb: { xs: 3, md: 6 },
        }}
      >
        <HeaderNav
          color="navy"
          items={tabs}
          activeIndex={active}
          onChange={select}
          ariaLabel="Offerings"
        />
      </Box>

      {/* key remounts the carousel so scroll position resets per tab */}
      <Box
        key={current.key}
        sx={{
          "@keyframes offerIn": {
            from: { opacity: 0, transform: "translateY(8px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          },
          animation: "offerIn 800ms ease-out",
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        }}
      >
        <Typography
          sx={{
            maxWidth: 1100,
            mx: "auto",
            mt: 3,
            mb: 3,
            fontFamily: "'Open Sans', sans-serif",
            fontWeight: 600,
            fontSize: "14px",
            lineHeight: { xs: 1.4, md: "100%" },
            letterSpacing: "0%",
            color: NAVY,
          }}
        >
          {current.description}
        </Typography>
        <ResourceCarousel
          items={current.items}
          sx={{ bgcolor: "transparent", py: 0, my: 0 }}
        />
      </Box>

      <Box sx={{ mt: 6, display: "flex", justifyContent: "center" }}>
        <Button as={Link} to={ctaHref} color="teal" variant="filled">
          {ctaLabel}
        </Button>
      </Box>
    </Box>
  );
}
