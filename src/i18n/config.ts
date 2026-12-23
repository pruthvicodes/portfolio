// The languages the site supports. The first part of every URL is one of these: /en or /de.
export const locales = ["en", "de"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

// The cookie that remembers a visitor's language choice.
export const localeCookie = "NEXT_LOCALE";

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// Text that exists in both languages, e.g. { en: "Projects", de: "Projekte" }.
export type Localized = Record<Locale, string>;
