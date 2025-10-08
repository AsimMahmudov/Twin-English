// src/types/index.ts
export type Word = {
  en: string;
  ru: string;
};

export type DayWords = {
  id: number; // 1–7
  name: string; // "Понедельник"
  words: Word[];
};