import Link from "next/link";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { research } from "@/content/research";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LanguageSwitcher } from "./language-switcher";

export function Header({ lang, t }: { lang: Locale; t: Dictionary }) {
  const links = [
    { href: `/${lang}#home`, label: t.nav.home },
    { href: `/${lang}#projects`, label: t.nav.projects },
    // Research and Experience links are shown only when those lists have entries.
    ...(research.length > 0 ? [{ href: `/${lang}#research`, label: t.nav.research }] : []),
    ...(experience.length > 0 ? [{ href: `/${lang}#experience`, label: t.nav.experience }] : []),
    { href: `/${lang}#about`, label: t.nav.about },
    { href: `/${lang}#contact`, label: t.nav.contact },
  ];

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-6">
      <Link href={`/${lang}`} className="text-lg font-bold tracking-tight">
        {profile.name}
      </Link>
      <nav className="flex items-center gap-6 text-sm">
        <ul className="hidden items-center gap-6 sm:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.cv[lang]} target="_blank" rel="noreferrer" className="hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4">
              {t.nav.cv}
            </a>
          </li>
        </ul>
        <LanguageSwitcher current={lang} label={t.nav.language} />
      </nav>
    </header>
  );
}
