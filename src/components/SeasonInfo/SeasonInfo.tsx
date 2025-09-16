// src/components/SeasonInfo/SeasonInfo.tsx
import React from "react";
import { Paper, Box, Typography, Chip } from "@mui/material";
import type { SeasonInfo as SIType } from "../../utils/seasons";
import styles from "./SeasonInfo.module.css";


interface SeasonInfoProps {
  info?: SIType | null; // opcional
  description?: string | null;
}

const SeasonInfo: React.FC<SeasonInfoProps> = ({ info, description }) => {
  if (!info && !description) {
    return (
      <Paper className={styles.container}>
        <Box className={styles.textBox}>
          <Typography variant="h5" className={styles.seasonTitle}>
            Nenhuma data definida
          </Typography>
          <Typography color="textSecondary">
            Por favor, selecione uma data ou clique em uma estação.
          </Typography>
        </Box>
      </Paper>
    );
  }

  return (
    <Paper className={styles.container}>
      <Box className={styles.textBox}>
        {info && (
          <>
            <Typography variant="h4" className={styles.seasonTitle}>
              {info.season}
            </Typography>
            <Typography color="textSecondary">
              Próxima estação: <strong>{info.nextSeason}</strong> — {info.daysToNext}{" "}
              {info.daysToNext === 1 ? "dia" : "dias"} restantes
            </Typography>
          </>
        )}
        {description && (
          <Typography color="textSecondary" sx={{ mt: 1 }}>
            {description}
          </Typography>
        )}
      </Box>
      {info && <Chip label={`${info.daysToNext} dias`} color="primary" className={styles.chip} />}
    </Paper>
  );
};



export default SeasonInfo;
