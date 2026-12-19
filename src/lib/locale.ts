import { create } from "zustand";

export const LOCALES = [
  "de",
  "en",
  "pl",
  "es",
  "fr",
  "it",
  "pt",
  "no",
  "tr",
  "ru",
  "uk",
  "ar",
  "he",
  "hi",
  "th",
  "zh",
  "ja",
  "ko",
  "id",
] as const;

export type Locale = (typeof LOCALES)[number];

export const LOCALE_NAME: Record<Locale, string> = {
  de: "Deutsch",
  en: "English",
  pl: "Polski",
  es: "Español",
  fr: "Français",
  it: "Italiano",
  pt: "Português",
  no: "Norsk",
  tr: "Türkçe",
  ru: "Русский",
  uk: "Українська",
  ar: "العربية",
  he: "עברית",
  hi: "हिन्दी",
  th: "ไทย",
  zh: "简体中文",
  ja: "日本語",
  ko: "한국어",
  id: "Indonesia",
};

export const RTL_LOCALES: Locale[] = ["ar", "he"];

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function languageFromSearch(search: string): Locale | undefined {
  const language = new URLSearchParams(search).get("lang");
  return language && isLocale(language) ? language : undefined;
}

export function browserLocale(languages: readonly string[]): Locale {
  for (const tag of languages) {
    const base = tag.toLowerCase().split(/[-_]/)[0];
    if (isLocale(base)) return base;
    if (base === "nb" || base === "nn") return "no";
  }
  return "en";
}

function writeLocale(locale: Locale) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  // An explicit choice of English must survive a refresh in a different browser language.
  url.searchParams.set("lang", locale);
  window.history.replaceState(window.history.state, "", url);
}

type LocaleState = {
  locale: Locale;
  ready: boolean;
  setLocale: (locale: Locale) => void;
  hydrate: () => void;
};

export const useLocale = create<LocaleState>((set, get) => ({
  locale: "en",
  ready: false,
  setLocale: (locale) => {
    writeLocale(locale);
    set({ locale, ready: true });
  },
  hydrate: () => {
    if (typeof window === "undefined") return;
    const { locale, ready } = get();
    const requested = languageFromSearch(window.location.search);
    const preferred = navigator.languages?.length ? navigator.languages : [navigator.language || "en"];
    const next = requested ?? (ready ? locale : browserLocale(preferred));
    if (!ready || next !== locale) set({ locale: next, ready: true });
  },
}));
