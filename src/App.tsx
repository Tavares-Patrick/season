// src/App.tsx
import React, { useState } from "react";
import { Box, Container } from "@mui/material";
import { parseISO } from "date-fns";
import { getSeasonInfo, type SeasonInfo as SIType, type SeasonName } from "./utils/seasons";
import DateForm from "./components/DateForm/DateForm";
import SeasonGallery from "./components/SeasonGallerty/SeasonGallerty";
import SeasonInfo from "./components/SeasonInfo/SeasonInfo";
import { SEASON_DESCRIPTIONS } from "./utils/descriptions";

const IMAGES = [
  { name: "Outono", src: "/images/aaron-burden-AtDUYurMJIU-unsplash.jpg", alt: "Imagem Outono" },
  { name: "Inverno", src: "/images/aaron-burden-cGW1w-qLix8-unsplash.jpg", alt: "Imagem Inverno" },
  { name: "Primavera", src: "/images/katrin_bloom-zuDofKhkyKs-unsplash.jpg", alt: "Imagem Primavera" },
  { name: "Verão", src: "/images/vicko-mozara-m82uh_vamhg-unsplash.jpg", alt: "Imagem Verão" },
];

const App: React.FC = () => {
  const [dateInput, setDateInput] = useState<string>("");
  const [seasonInfo, setSeasonInfo] = useState<SIType | null>(null);
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);
  const [description, setDescription] = useState<string | null>(null);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => setDateInput(e.target.value);

  const handleSubmit = () => {
    if (!dateInput) return;

    const parsed = parseISO(dateInput);
    parsed.setHours(12, 0, 0, 0);
    const info = getSeasonInfo(parsed);
    setSeasonInfo(info);

    const idx = IMAGES.findIndex((im) => im.name === info.season);
    setHighlightedIndex(idx >= 0 ? idx : null);

    setDescription(SEASON_DESCRIPTIONS[info.season]);
  };

  const handleClear = () => {
    setDateInput("");
    setSeasonInfo(null);
    setHighlightedIndex(null);
    setDescription(null);
  };

  return (
    <Box sx={{ minHeight: "100vh", position: "relative", pb: 6 }}>
      {/* fundo da estação */}
      {highlightedIndex !== null && (
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            zIndex: 0,
            backgroundImage: `url(${IMAGES[highlightedIndex].src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.85)",
            transition: "opacity 500ms ease",
            opacity: 0.95,
          }}
          aria-hidden
        />
      )}

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 10, pt: 6 }}>
        {/* formulário */}
        <DateForm
          dateInput={dateInput}
          onDateChange={handleDateChange}
          onSubmit={handleSubmit}
          onClear={handleClear}
        />

        {/* galeria de estações */}
        <SeasonGallery
          images={IMAGES}
          highlightedIndex={highlightedIndex}
          seasonInfo={seasonInfo}
          onSelect={(idx) => {
            setHighlightedIndex(idx);
            const seasonName = IMAGES[idx].name as SeasonName;

            if (!dateInput) {
              // Nenhuma data definida
              setSeasonInfo(null);
              setDescription(SEASON_DESCRIPTIONS[seasonName]);
            } else {
              // Data definida
              const info: SIType = {
                season: seasonName,
                nextSeason: seasonName,
                daysToNext: 0,
                seasonStart: new Date(),
                nextSeasonStart: new Date(),
              };
              
              setSeasonInfo(info);
              
            }
          }}
        />

        {/* informações da estação */}
        <SeasonInfo info={seasonInfo} />
        {description && (
          <Box>
            
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default App;
