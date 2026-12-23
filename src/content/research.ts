import type { Localized } from "@/i18n/config";

export type Research = {
  title: string; // the paper's official title, exactly as published
  venue?: string; // journal or conference, e.g. "IJRASET, Vol. 12, Issue 5"
  year?: number;
  status?: "published" | "accepted" | "under-review" | "in-progress";
  role: Localized; // your part, e.g. lead author or co-author
  coauthors?: string; // the other authors' names
  summary: Localized; // 1–2 sentences: what you studied and how
  methods: (string | Localized)[]; // shown as tags: plain text, or { en, de } if it needs translating
  url?: string; // DOI link, journal page, or a PDF in public/research/
};

// ✏️  TO ADD A PAPER: copy the template below, paste it at the top of the list,
// remove the // at the start of each line, and fill it in. Newest first.
// Lines marked "optional" can be left out.
//
//   {
//     title: "Title of the paper",
//     venue: "Journal or conference name", // optional
//     year: 2027, // optional
//     status: "in-progress", // optional: "published", "accepted", "under-review" or "in-progress"
//     role: { en: "Lead author", de: "Hauptautor" }, // or { en: "Co-author", de: "Mitautor" }
//     coauthors: "Name of your guide", // optional
//     summary: {
//       en: "What the paper studies and how.",
//       de: "Was die Arbeit untersucht und wie.",
//     },
//     methods: ["Python", "Regression"],
//     url: "https://doi.org/...", // optional
//   },

// Draft papers are kept privately in private-notes/research-drafts.md (not uploaded).

export const research: Research[] = [];
