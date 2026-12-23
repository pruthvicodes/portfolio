import type { Localized } from "@/i18n/config";

export type Experience = {
  role: Localized; // e.g. { en: "Machine Learning Intern", de: "Praktikant Machine Learning" }
  organization: string;
  location: Localized;
  period: Localized; // e.g. { en: "Jun 2026 – Aug 2026", de: "Juni 2026 – Aug. 2026" }
  points: Localized[]; // 1–3 short lines: what you did and what came out of it
  certificate?: string; // optional: a file in public/certificates/, e.g. "/certificates/my-internship.pdf"
};

// While this list is empty, the Experience section is hidden on the website.
//
// ✏️  TO ADD EXPERIENCE: copy the template below, paste it between the [ ] brackets,
// remove the // at the start of each line, and fill it in. Newest first.
// Internships, freelance work, research assistant roles, hackathons and team projects all count.
//
//   {
//     role: { en: "Machine Learning Intern", de: "Praktikant Machine Learning" },
//     organization: "Company name",
//     location: { en: "Pune, India · Remote", de: "Pune, Indien · Remote" },
//     period: { en: "Jun 2026 – Aug 2026", de: "Juni 2026 – Aug. 2026" },
//     points: [
//       { en: "What you worked on, in one line.", de: "Woran Sie gearbeitet haben, in einem Satz." },
//       { en: "A result you can point to.", de: "Ein konkretes Ergebnis." },
//     ],
//     certificate: "/certificates/my-internship.pdf", // optional
//   },

export const experience: Experience[] = [
  {
    role: { en: "Machine Learning Intern", de: "Praktikant Machine Learning" },
    organization: "VentCorp",
    location: { en: "Online", de: "Online" },
    period: { en: "Jan 2026 – Feb 2026", de: "Jan. 2026 – Feb. 2026" },
    points: [
      {
        en: "Six-week online internship programme in the fundamentals of machine learning (AICTE-approved).",
        de: "Sechswöchiges Online-Praktikumsprogramm zu den Grundlagen des Machine Learning (AICTE-anerkannt).",
      },
      {
        en: "Learned core machine learning algorithms and implemented several models.",
        de: "Zentrale Machine-Learning-Algorithmen erlernt und mehrere Modelle implementiert.",
      },
      {
        en: "Built a complete machine learning project as the final assignment.",
        de: "Ein vollständiges Machine-Learning-Projekt als Abschlussarbeit umgesetzt.",
      },
    ],
    certificate: "/certificates/ventcorp-ml-internship.pdf",
  },
  {
    role: { en: "Machine Learning Intern", de: "Praktikant Machine Learning" },
    organization: "InternsElite",
    location: { en: "Online", de: "Online" },
    period: { en: "Jan 2025 – Apr 2025", de: "Jan. 2025 – Apr. 2025" },
    points: [
      {
        en: "Three-month online internship in machine learning.",
        de: "Dreimonatiges Online-Praktikum im Bereich Machine Learning.",
      },
      {
        en: "Learned core machine learning algorithms and implemented several models.",
        de: "Zentrale Machine-Learning-Algorithmen erlernt und mehrere Modelle implementiert.",
      },
      {
        en: "Built a complete machine learning project as the final assignment.",
        de: "Ein vollständiges Machine-Learning-Projekt als Abschlussarbeit umgesetzt.",
      },
    ],
    certificate: "/certificates/internselite-ml-internship.pdf",
  },
  {
    role: {
      en: "Associate Professional Assistance Officer (APAO)",
      de: "Associate Professional Assistance Officer (APAO)",
    },
    organization: "Rotaract Club of D. Y. Patil International University",
    location: { en: "Pune, India · Volunteer", de: "Pune, Indien · Ehrenamtlich" },
    period: { en: "Jul 2024 – Jun 2025", de: "Juli 2024 – Juni 2025" },
    points: [
      {
        en: "Selected through a competitive process for the club committee for the Rotary year 2024–25 (Rotaract District 3131).",
        de: "Über ein Auswahlverfahren in den Vorstand des Clubs für das Rotary-Jahr 2024–25 berufen (Rotaract-Distrikt 3131).",
      },
      {
        en: "Organised placement guidance seminars where alumni who had been placed in companies shared their experience and advice with current students.",
        de: "Seminare zur Berufseinstiegsberatung mitorganisiert, in denen Alumni, die bereits eine Stelle gefunden hatten, ihre Erfahrungen und Tipps an Studierende weitergaben.",
      },
      {
        en: "Supported community service projects and team events, building teamwork, communication and event coordination skills.",
        de: "Mitarbeit an sozialen Projekten und Teamveranstaltungen; dabei Teamarbeit, Kommunikation und Eventorganisation gestärkt.",
      },
    ],
  },
];
