import { useEffect, useRef, useState } from "react";
import { Box, IconButton } from "@mui/material";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import ResourceCard from "../ResourceCard/ResourceCard";

const GAP = { xs: "16px", xl: "36px" };

const cardBasis = {
  xs: "78%",
  sm: "calc((100% - 16px) / 2)",
  md: "calc((100% - 32px) / 3)",
  lg: "calc((100% - 48px) / 4)",
  xl: "272px",
};

// Shown when `items` is empty
const PLACEHOLDER_ITEMS = Array.from({ length: 4 }, (_, i) => ({
  id: `placeholder-${i}`,
  shortTitle: "Event title",
  caption: "Event description",
  image: null,
}));

export default function ResourceCarousel({ items = [], sx = {} }) {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const displayItems = items.length ? items : PLACEHOLDER_ITEMS;

  const updateEdges = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  };

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [displayItems]);

  // Scroll by one card; card width and gap are measured so it's right at any breakpoint
  const scroll = (dir) => {
    const el = trackRef.current;
    const card = el?.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" });
  };

  const arrowSx = {
    color: "#02153D",
    display: { xs: "none", sm: "inline-flex" }, // phones swipe instead
    "&.Mui-disabled": { color: "rgba(255,255,255,0.3)" },
  };

  return (
    <Box
      component="section"
      sx={{
        bgcolor: "#444",
        py: { xs: 2, sm: 4 },
        px: { xs: 1.5, md: 4 },
        ...sx,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          maxWidth: 1292, // 4 cards + 3 gaps + arrows
          mx: "auto",
        }}
      >
        <IconButton
          aria-label="Previous"
          onClick={() => scroll(-1)}
          disabled={atStart}
          sx={arrowSx}
        >
          <ChevronLeft />
        </IconButton>

        <Box
          ref={trackRef}
          onScroll={updateEdges}
          sx={{
            display: "grid",
            gridAutoFlow: "column",
            gridAutoColumns: cardBasis,
            columnGap: GAP,
            flex: 1,
            minWidth: 0, // lets the track shrink instead of overflowing the page
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
            py: "4px", // room for the card shadow
          }}
        >
          {displayItems.map((item) => (
            <ResourceCard
              key={item.id}
              title={item.shortTitle ?? item.title}
              description={item.caption ?? item.description}
              image={item.image}
              sx={{
                width: "auto", // the grid column sets the width
                scrollSnapAlign: "start",
              }}
            />
          ))}
        </Box>

        <IconButton
          aria-label="Next"
          onClick={() => scroll(1)}
          disabled={atEnd}
          sx={arrowSx}
        >
          <ChevronRight />
        </IconButton>
      </Box>
    </Box>
  );
}