"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeCookie, locales, type Locale } from "@/i18n/config";

// The EN / DE pill. Keeps the visitor on the same page and remembers the choice for a year.
export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname();
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center rounded-full border border-line px-1 py-0.5 text-xs"
    >
      {locales.map((locale, i) => (
        <span key={locale} className="flex items-center">
          {i > 0 && <span aria-hidden="true" className="text-muted">/</span>}
          <Link
            href={`/${locale}${rest ? `/${rest}` : ""}`}
            hrefLang={locale}
            aria-current={locale === current ? "true" : undefined}
            onClick={() => {
              document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
            }}
            className={`rounded-full px-2 py-1.5 uppercase ${
              locale === current ? "font-bold text-ink" : "text-muted hover:text-ink"
            }`}
          >
            {locale}
          </Link>
        </span>
      ))}
    </div>
  );
}
