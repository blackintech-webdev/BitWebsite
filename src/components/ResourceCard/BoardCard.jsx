import ResourceCard from "./ResourceCard";

// Figma "board member light" (509:8843)
export default function BoardCard({ position, name, description, image, sx }) {
  return (
    <ResourceCard
      title={position}
      name={name}
      description={description}
      descriptionColor="#282F3E" // text/secondary
      image={image}
      imageRatio="272 / 265" // no phone crop, to keep faces in frame
      sx={sx}
    />
  );
}