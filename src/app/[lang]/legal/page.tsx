import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TextLink } from "@/components/ui";
import { profile } from "@/content/profile";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

// Impressum and privacy policy, expected on German-facing websites.
// This is a starting template, not legal advice: check it before you publish the site.

export async function generateMetadata({ params }: PageProps<"/[lang]/legal">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: getDictionary(lang).legal.title,
    alternates: { canonical: `/${lang}/legal`, languages: { en: "/en/legal", de: "/de/legal" } },
  };
}

export default async function LegalPage({ params }: PageProps<"/[lang]/legal">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).legal;

  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-8 leading-relaxed">
      <h1 className="text-4xl font-bold tracking-tight">{t.title}</h1>

      <h2 className="mt-12 text-2xl font-bold tracking-tight">{t.imprintTitle}</h2>
      <p className="mt-4">{t.imprintIntro}</p>
      <p className="mt-2">
        {profile.name}
        <br />
        {profile.address}
      </p>
      <p className="mt-4">
        {t.contact}: <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
      </p>

      <h2 className="mt-12 text-2xl font-bold tracking-tight">{t.privacyTitle}</h2>
      {t.privacy.map((paragraph) => (
        <p key={paragraph} className="mt-4 text-muted">
          {paragraph}
        </p>
      ))}
    </article>
  );
}
