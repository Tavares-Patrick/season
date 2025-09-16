// src/utils/seasons.ts
import { differenceInCalendarDays } from "date-fns";

export type SeasonName = "Outono" | "Inverno" | "Primavera" | "Verão";

export type SeasonInfo = {
  season: SeasonName;
  nextSeason: SeasonName | null;
  daysToNext: number | null;
  seasonStart: Date | null;
  nextSeasonStart: Date | null;
};

/**
 * Recebe uma Date (com horário razoável) e retorna a estação atual
 * e informações sobre a próxima estação.
 */

export function getSeasonInfo(date: Date): SeasonInfo {
   // garantir hora neutra para evitar problemas de fuso no limite do dia
   const d = new Date(date);
   d.setHours(12, 0, 0, 0);

   const year = d.getFullYear();

   // lista de pontos de início (ordenados cronologicamente, cobrindo wrap de ano)
    const starts = [
    { name: "Verão" as SeasonName, start: new Date(year - 1, 11, 21) }, // 21/12 ano anterior
    { name: "Outono" as SeasonName, start: new Date(year, 2, 21) }, // 21/03
    { name: "Inverno" as SeasonName, start: new Date(year, 5, 21) }, // 21/06
    { name: "Primavera" as SeasonName, start: new Date(year, 8, 23) }, // 23/09
    { name: "Verão" as SeasonName, start: new Date(year, 11, 21) }, // 21/12 (ano corrente)
    { name: "Outono" as SeasonName, start: new Date(year + 1, 2, 21) }, // 21/03 próximo ano (para facilitar cálculo do next)
  ];


  // encontrar índice i tal que starts[i].start <= d < starts[i+1].start
  let idx = 0;
  for (let i = 0; i < starts.length - 1; i++) {
    if (d >= starts[i].start && d < starts[i + 1].start) {
      idx = i;
      break;
    }
  }

  const season = starts[idx].name;
  const seasonStart = starts[idx].start;
  const nextSeasonStart = starts[idx + 1].start;
  const nextSeason = starts[idx + 1].name;
  const daysToNext = differenceInCalendarDays(nextSeasonStart, d);

  return {
    season,
    seasonStart,
    nextSeason,
    nextSeasonStart,
    daysToNext,
  }
}

