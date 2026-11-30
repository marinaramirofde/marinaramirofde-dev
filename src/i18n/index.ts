import { en } from "./en";
import { es } from "./es";
import { cvEs, cvEn } from "./cv";
import type { Locale } from "../types/portfolio";

export const dictionaries = { es: { ...es, cv: cvEs }, en: { ...en, cv: cvEn } };

export type TranslationKey = keyof typeof es;

export function getDictionary(locale: Locale = "es") {
  return dictionaries[locale] ?? dictionaries.es;
}
