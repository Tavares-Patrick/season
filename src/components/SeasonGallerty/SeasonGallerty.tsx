import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid"; // este é o novo Grid em v7
import styles from "./SeasonGallery.module.css";
import type { SeasonInfo } from "../../utils/seasons";

interface ImageType {
  name: string;
  src: string;
  alt: string;
}

interface SeasonGalleryProps {
  images: ImageType[];
  highlightedIndex: number | null;
  onSelect: (index: number) => void;
  seasonInfo?: SeasonInfo | null;
}

const SeasonGallery: React.FC<SeasonGalleryProps> = ({ images, highlightedIndex, onSelect }) => {
  return (
    <Grid container spacing={1} className={styles.gallery}>
      {images.map((img, i) => {
        const isHighlighted = highlightedIndex === i;
        const opacity = highlightedIndex === null ? 0.95 : isHighlighted ? 1 : 0.32;

        return (
          <Grid
            key={img.name}
            size={{ xs: 12, sm: 6, md: 3 }} // novo modo no v7
            className={styles.gridItem}   // opcional para styling
          >
            <Box
              className={styles.card}
              style={{
                boxShadow: isHighlighted ? "0 12px 40px rgba(2,6,23,0.18)" : "none",
                border: isHighlighted ? "2px solid rgba(255,255,255,0.12)" : "none",
              }}
              onClick={() => onSelect(i)}
            >
              <Box
                component="img"
                src={img.src}
                alt={img.alt}
                className={styles.image}
                style={{
                  opacity,
                  transform: isHighlighted ? "scale(1.05)" : "scale(1)",
                }}
              />
              <Box className={styles.label}>{img.name}</Box>
            </Box>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default SeasonGallery;
