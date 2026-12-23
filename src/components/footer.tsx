import Link from "next/link";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted">
        <span>© {profile.name}</span>
        <Link href={`/${lang}/legal`} className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-accent">
          {t.footer.legal}
        </Link>
      </div>
    </footer>
  );
}
