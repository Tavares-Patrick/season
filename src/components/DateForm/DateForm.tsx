// src/components/DateForm/DateForm.tsx
import React from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import styles from "./DateForm.module.css";

interface DateFormProps {
  dateInput: string;
  onDateChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
  onClear: () => void;
}

const DateForm: React.FC<DateFormProps> = ({
  dateInput,
  onDateChange,
  onSubmit,
  onClear,
}) => {
  return (
    <form className={styles.form} onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <Box className={styles.textContainer}>
        <Typography variant="h5" className={styles.title}>
          Qual é a estação do ano?
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Digite a data ou selecione no calendário e pressione Enter.
        </Typography>
      </Box>

      <Box className={styles.controls}>
        <TextField
          id="date-input"
          label="Escolha a data"
          type="date"
          value={dateInput}
          onChange={onDateChange}
          InputLabelProps={{ shrink: true }}
          size="small"
          className={styles.dateInput}
        />

        <Button type="submit" className={styles.showBtn}>
          Mostrar
        </Button>

        <Button type="button" onClick={onClear} className={styles.clearBtn}>
          Limpar
        </Button>
      </Box>
    </form>
  );
};

export default DateForm;
