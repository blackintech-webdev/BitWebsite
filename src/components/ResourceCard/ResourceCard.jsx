import { useState } from "react";
import { Box, Card, CardMedia, Typography } from "@mui/material";

// Tokens from the Figma card (node 16:59)
const TITLE_COLOR = "#28578C"; // secondary-1/100
const TEXT_COLOR = "#02153D"; // text/primary

// Figma image ratio (272 x 265) from sm up, 4:3 on phones
const imageSizeSx = {
  width: "100%",
  height: "auto",
  aspectRatio: { xs: "4 / 3", sm: "272 / 265" },
};

export default function ResourceCard({ title, description, image, sx = {} }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showBlank = !image || failedSrc === image;

  return (
    <Card
      elevation={0}
      sx={{
        display: "flex",
        flexDirection: "column",
        bgcolor: "#fff",
        borderRadius: "16px",
        boxShadow: "0 1px 3px #0000001a, 0 1px 2px #0000000f",
        ...sx,
      }}
    >
      {showBlank ? (
        <Box
          role="img"
          aria-label="Image unavailable"
          sx={{
            ...imageSizeSx,
            background:
              "repeating-conic-gradient(#efefef 0% 25%, #fafafa 0% 50%) 50% / 24px 24px",
          }}
        />
      ) : (
        <CardMedia
          component="img"
          image={image}
          alt={title}
          loading="lazy"
          onError={() => setFailedSrc(image)}
          sx={{ "&&": { ...imageSizeSx, objectFit: "cover", display: "block" } }}
        />
      )}

      <Box sx={{ pt: "16px", pb: "20px", px: { xs: "16px", sm: "24px" } }}>
        <Typography
          component="h3"
          noWrap
          sx={{
            m: 0,
            color: TITLE_COLOR,
            fontFamily: "'Roboto', sans-serif",
            fontWeight: 500,
            fontSize: "15px",
            lineHeight: "26px",
            letterSpacing: "0.46px",
            textTransform: "uppercase",
          }}
        >
          {title}
        </Typography>

        {/* Fixed at two lines so cards match; longer text scrolls */}
        <Typography
          component="div"
          tabIndex={0}
          sx={{
            height: "3.2em",
            overflowY: "auto",
            overscrollBehavior: "contain",
            scrollbarWidth: "thin",
            color: TEXT_COLOR,
            fontFamily: "'Open Sans', sans-serif",
            fontWeight: 600,
            fontSize: { xs: "16px", sm: "18px" },
            lineHeight: 1.6,
            letterSpacing: 0,
          }}
        >
          {description}
        </Typography>
      </Box>
    </Card>
  );
}