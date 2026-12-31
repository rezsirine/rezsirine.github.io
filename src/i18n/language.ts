import { translations } from "./translations";

export type Language = "en" | "fr";
function initialLanguage(): Language {
  try { return localStorage.getItem("sirine-language") === "fr" ? "fr" : "en"; }
  catch { return "en"; }
}
let language = initialLanguage();
export function getLanguage() { return language; }
export function setLanguage(value: Language) {
  language = value;
  try { localStorage.setItem("sirine-language", value); } catch { /* Storage may be unavailable. */ }
  document.documentElement.lang = value;
}
export function translate(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(translate);
  if (typeof value !== "string" || language === "en") return value;
  const trimmed = value.trim();
  const translated = translations[trimmed];
  return translated ? value.replace(trimmed, translated) : value;
}
export function translateProps(props: Record<string, unknown> | null) {
  if (!props) return props;
  const result = { ...props };
  for (const key of ["children", "title", "text", "eyebrow", "alt", "placeholder", "aria-label", "aria-description"]) {
    if (key in result) result[key] = translate(result[key]);
  }
  return result;
}
