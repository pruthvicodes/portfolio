import type { Dictionary } from "./en";

// Interface text in German. TypeScript reports an error if a key from en.ts is missing here.
export const de: Dictionary = {
  meta: {
    title: "KI-/ML-Portfolio",
    description:
      "KI- und Data-Science-Studium in Pune, im letzten Studienjahr: Machine-Learning-Anwendungen für Gesundheitswesen und Finanzen. Masterstudium in Deutschland in Vorbereitung.",
  },
  nav: {
    projects: "Projekte",
    research: "Forschung",
    experience: "Erfahrung",
    about: "Über mich",
    contact: "Kontakt",
    cv: "Lebenslauf",
    language: "Sprache",
  },
  hero: {
    eyebrow: "KI / ML · Masterbewerbung Deutschland",
    titleStart: "Machine Learning,",
    titleAccent: "das wirklich nützt.",
    intro:
      "Im letzten Jahr meines Studiums in KI und Data Science entwickle ich Machine-Learning-Anwendungen für Gesundheitswesen und Finanzen. Ich bereite mich auf ein Masterstudium in Deutschland vor.",
    ctaProjects: "Projekte ansehen",
    ctaCv: "Lebenslauf (Englisch)",
    featured: "Ausgewähltes Projekt",
  },
  projects: {
    title: "Projekte",
    intro: "Eine Auswahl meiner Arbeiten. Zu jedem Projekt gibt es den Code.",
    code: "Code",
    demo: "Live-Demo",
  },
  research: {
    title: "Forschung",
    intro: "Forschungsarbeiten, an denen ich mitgewirkt habe.",
    read: "Zur Arbeit",
    with: "Mit",
    status: {
      published: "Veröffentlicht",
      accepted: "Angenommen",
      "under-review": "In Begutachtung",
      "in-progress": "In Arbeit",
    },
  },
  experience: {
    title: "Erfahrung",
  },
  certifications: {
    title: "Zertifikate",
    view: "Zertifikat ansehen",
  },
  about: {
    title: "Über mich",
    education: "Ausbildung",
    location: "Standort",
    languages: "Sprachen",
    skills: "Kenntnisse",
  },
  contact: {
    title: "Kontakt",
    body: "Auf der Suche nach einem Praktikum in KI / ML, Data Science oder Datenanalyse, in Indien oder Deutschland.",
    email: "E-Mail schreiben",
  },
  footer: {
    legal: "Impressum & Datenschutz",
  },
  legal: {
    title: "Impressum & Datenschutz",
    imprintTitle: "Impressum",
    imprintIntro: "Angaben gemäß § 5 DDG:",
    contact: "Kontakt",
    privacyTitle: "Datenschutzerklärung",
    privacy: [
      "Diese Website wird bei [Hosting-Anbieter, z. B. Vercel Inc.] gehostet. Beim Besuch verarbeitet der Anbieter technische Daten wie IP-Adresse, Browsertyp und Zugriffszeit in Server-Logs, um die Website auszuliefern und abzusichern (Art. 6 Abs. 1 lit. f DSGVO).",
      "Diese Website verwendet keine Tracking- oder Werbe-Cookies. Sie speichert nur ein kleines Cookie (NEXT_LOCALE), um Ihre Sprachwahl zu merken.",
      "Wenn Sie mir eine E-Mail schreiben, nutze ich Ihre Nachricht nur, um Ihnen zu antworten.",
      "Sie haben das Recht auf Auskunft, Berichtigung und Löschung Ihrer Daten sowie auf Beschwerde bei einer Datenschutzaufsichtsbehörde. Wenden Sie sich dazu an die oben genannte E-Mail-Adresse.",
    ],
  },
};
