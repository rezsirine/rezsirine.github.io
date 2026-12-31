import { translations } from "./translations";

export type Language = "en" | "fr";
function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem("sirine-language");
    if (saved === "fr" || saved === "en") return saved;
  } catch { /* Storage may be unavailable. */ }
  return typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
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
  if (translated) return value.replace(trimmed, translated);
  if (trimmed.endsWith(" gallery")) return value.replace(" gallery", " · galerie");
  if (trimmed.endsWith(" application architecture")) return value.replace(" application architecture", " · architecture applicative");
  if (trimmed.endsWith(" architecture overview")) return value.replace(" architecture overview", " · aperçu de l’architecture");
  if (trimmed.endsWith(" portfolio views")) return value.replace(" portfolio views", " vues du portfolio");
  return value;
}
export function translateProps(props: Record<string, unknown> | null) {
  if (!props) return props;
  const result = { ...props };
  for (const key of ["children", "title", "text", "eyebrow", "alt", "placeholder", "aria-label", "aria-description"]) {
    if (key in result) result[key] = translate(result[key]);
  }
  return result;
}
