import { useState } from "react";
import { Box, Card, CardMedia, Typography } from "@mui/material";

// Figma tokens: "event light" (16:59) and "event dark" (509:8915)
const VARIANTS = {
  light: {
    background: "#FFFFFF",
    title: "#28578C", // secondary-1/100
    name: "#462B7F", // secondary-2/100
    description: "#02153D", // text/primary
  },
  dark: {
    background: "#02153D", // primary/100
    title: "#94A2BF", // accent-2/100
    name: "#FCFCFCE6", // no dark board design; matches the text
    description: "#FCFCFCE6", // text/contrast-secondary
  },
};

// Every line shares these, so they sit on the same left edge
const lineSx = { m: 0, p: 0, textAlign: "left" };

const bodySx = {
  ...lineSx,
  fontFamily: "'Open Sans', sans-serif",
  fontWeight: 600,
  fontSize: "18px",
  lineHeight: 1.6,
  letterSpacing: 0,
};

export default function ResourceCard({
  title,
  name, // optional, used by BoardCard
  description,
  descriptionColor, // optional override
  image,
  variant = "light",
  imageRatio = { xs: "4 / 3", sm: "272 / 265" },
  sx = {},
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showBlank = !image || failedSrc === image;
  const colors = VARIANTS[variant] ?? VARIANTS.light;
  const imageSx = { width: "100%", height: "auto", aspectRatio: imageRatio };

  return (
    <Card
      elevation={0}
      sx={{
        // image, title, text: rows are shared with neighbors in a grid parent
        display: "grid",
        gridRow: "span 3",
        gridTemplateRows: "subgrid",
        rowGap: 0,
        alignContent: "start",
        width: 272,
        maxWidth: "100%",
        bgcolor: colors.background,
        backgroundImage: "none", // stops MUI dark-mode tint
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
            ...imageSx,
            background:
              "repeating-conic-gradient(#efefef 0% 25%, #fafafa 0% 50%) 50% / 24px 24px",
          }}
        />
      ) : (
        <CardMedia
          component="img"
          image={image}
          alt={name ?? title}
          loading="lazy"
          onError={() => setFailedSrc(image)}
          sx={{ "&&": { ...imageSx, objectFit: "cover", display: "block" } }}
        />
      )}

      <Typography
        component="p"
        sx={{
          ...lineSx,
          pt: "16px",
          px: "24px",
          pb: "6px",
          overflowWrap: "break-word",
          color: colors.title,
          fontFamily: "'Roboto', sans-serif",
          fontWeight: 500,
          fontSize: "15px",
          lineHeight: "20px",
          letterSpacing: "0.46px",
          textTransform: "uppercase",
        }}
      >
        {title}
      </Typography>

      <Box sx={{ px: "24px", pb: "20px" }}>
        {name && (
          <Typography component="h3" sx={{ ...bodySx, color: colors.name }}>
            {name}
          </Typography>
        )}

        {/* Up to three lines, then scrolls; the row stretches cards to match */}
        <Typography
          component="div"
          tabIndex={0}
          sx={{
            ...bodySx,
            color: descriptionColor ?? colors.description,
            fontSize: "15px", // smaller than Figma's 18px
            lineHeight: 1.5,
            maxHeight: "4.5em",
            overflowY: "auto",
            overscrollBehavior: "contain",
            scrollbarWidth: "thin",
          }}
        >
          {description}
        </Typography>
      </Box>
    </Card>
  );
}