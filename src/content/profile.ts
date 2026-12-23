import type { StaticImageData } from "next/image";
import type { Localized } from "@/i18n/config";
// Your photo. To change it, replace src/content/images/profile.jpg with a new file
// of the same name. To remove it, delete the "photo" lines below.
import profilePhoto from "./images/profile.jpg";

// A skill is either a name that is the same in both languages ("Python"),
// or one that needs translating ({ en: "Statistics", de: "Statistik" }).
export type Skill = string | Localized;

// ✏️  YOUR DETAILS. Text with { en, de } is shown in the matching language.
export const profile = {
  name: "Prithviraj Chavan",
  email: "chavanprithviraj51@gmail.com",
  github: "https://github.com/pruthvicodes",
  linkedin: "https://www.linkedin.com/in/prithvirajshahajichavan",
  // Postal address for the legal notice (Impressum). Fill in before the site goes live.
  address: "[Street and number], [Postcode] Pune, India",

  // The file the "Download CV" button opens, per language.
  // When you have a German CV, put it in public/cv/ and change the de line.
  cv: {
    en: "/cv/Prithviraj_Chavan_CV_EN.pdf",
    de: "/cv/Prithviraj_Chavan_CV_EN.pdf",
  } satisfies Localized,

  // Shown in the About section. alt describes the photo for screen readers.
  photo: {
    src: profilePhoto,
    alt: { en: "Portrait of Prithviraj Chavan", de: "Porträt von Prithviraj Chavan" },
  } as { src: StaticImageData; alt: Localized } | undefined,

  location: { en: "Pune, India", de: "Pune, Indien" } satisfies Localized,

  about: [
    {
      en: "I'm a final-year Artificial Intelligence & Data Science student in Pune. I build end-to-end machine learning applications, from data cleaning and modelling to dashboards and APIs, with a focus on healthcare and finance.",
      de: "Ich studiere im letzten Jahr Künstliche Intelligenz und Data Science in Pune. Ich entwickle Machine-Learning-Anwendungen von Anfang bis Ende, von der Datenaufbereitung und Modellierung bis zu Dashboards und APIs, mit Schwerpunkt auf Gesundheitswesen und Finanzen.",
    },
    {
      en: "My work covers time-series forecasting, classification and explainable AI, and I'm expanding into generative and agentic AI and MLOps. I care about models that are not only accurate, but also explainable and useful to the people who rely on them.",
      de: "Meine Schwerpunkte sind Zeitreihenprognosen, Klassifikation und erklärbare KI; derzeit vertiefe ich generative und agentenbasierte KI sowie MLOps. Mir ist wichtig, dass Modelle nicht nur genau, sondern auch nachvollziehbar und für ihre Nutzer wirklich hilfreich sind.",
    },
    {
      en: "I'm preparing for a Master's degree in Germany and learning German alongside my studies.",
      de: "Ich bereite mich auf ein Masterstudium in Deutschland vor und lerne parallel zum Studium Deutsch.",
    },
  ] satisfies Localized[],

  education: [
    {
      degree: {
        en: "B.E. Artificial Intelligence and Data Science",
        de: "B.E. Künstliche Intelligenz und Data Science",
      },
      school: "Dr. D. Y. Patil Institute of Engineering, Management and Research, Pune · Savitribai Phule Pune University",
      years: "2023 – 2027",
      detail: { en: "CGPA 8.62 / 10", de: "CGPA 8,62 / 10" },
    },
  ] satisfies { degree: Localized; school: string; years: string; detail?: Localized }[],

  languages: [
    { name: { en: "English", de: "Englisch" }, level: { en: "B2", de: "B2" } },
    {
      name: { en: "German", de: "Deutsch" },
      level: { en: "A1 certified · A2 in progress", de: "A1 zertifiziert · A2 in Arbeit" },
    },
    { name: { en: "Marathi", de: "Marathi" }, level: { en: "Native", de: "Muttersprache" } },
    { name: { en: "Hindi", de: "Hindi" }, level: { en: "Fluent", de: "Fließend" } },
  ] satisfies { name: Localized; level: Localized }[],

  skills: [
    { group: { en: "Programming", de: "Programmiersprachen" }, items: ["Python", "SQL", "C++"] },
    {
      group: { en: "Machine learning", de: "Machine Learning" },
      items: [
        "scikit-learn",
        "pandas",
        "NumPy",
        { en: "Time-series forecasting", de: "Zeitreihenprognose" },
        "Prophet",
        "SARIMA",
        { en: "Classification & regression", de: "Klassifikation & Regression" },
        "Feature engineering",
      ],
    },
    {
      group: { en: "Generative & agentic AI", de: "Generative & agentenbasierte KI" },
      items: ["LLMs", "Prompt engineering", { en: "RAG (concepts)", de: "RAG (Grundlagen)" }],
    },
    {
      group: { en: "Data analysis & visualisation", de: "Datenanalyse & Visualisierung" },
      items: [
        "EDA",
        { en: "Statistics", de: "Statistik" },
        { en: "Hypothesis testing", de: "Hypothesentests" },
        { en: "Explainable AI (SHAP)", de: "Erklärbare KI (SHAP)" },
        "Matplotlib",
        "Seaborn",
      ],
    },
    {
      group: { en: "MLOps & tools", de: "MLOps & Werkzeuge" },
      items: [
        "Git / GitHub",
        "Streamlit",
        "FastAPI",
        "MLflow",
        { en: "Docker (basics)", de: "Docker (Grundlagen)" },
        "Jupyter",
        "VS Code",
      ],
    },
    {
      group: { en: "Databases & cloud", de: "Datenbanken & Cloud" },
      items: ["MySQL", "SQLite", { en: "AWS (ML foundations)", de: "AWS (ML-Grundlagen)" }],
    },
    {
      group: { en: "Soft skills", de: "Soft Skills" },
      items: [
        { en: "Teamwork & collaboration", de: "Teamarbeit" },
        { en: "Communication", de: "Kommunikation" },
        { en: "Event coordination", de: "Eventorganisation" },
        { en: "Leadership", de: "Führungskompetenz" },
        { en: "Community service", de: "Ehrenamtliches Engagement" },
      ],
    },
  ] satisfies { group: Localized; items: Skill[] }[],
};
