import type { Localized } from "@/i18n/config";

export type Project = {
  slug: string; // short unique id, e.g. "house-price-model"
  title: Localized;
  summary: Localized; // 1–2 sentences: problem, approach, result
  tags: string[];
  year?: number;
  github?: string;
  demo?: string;
  featured?: boolean; // the first featured project is shown at the top of the homepage
};

// ✏️  TO ADD A PROJECT: copy one block below, paste it at the top of the list and edit it.
export const projects: Project[] = [
  {
    slug: "capacityiq",
    featured: true,
    title: {
      en: "CapacityIQ: ED demand forecasting",
      de: "CapacityIQ: Auslastungsprognose für Notaufnahmen",
    },
    summary: {
      en: "Decision-support system that forecasts emergency-department arrivals and predicts admissions, to help plan beds and staff. Forecasts reach ~7.3% MAPE; the admission model reaches 0.84 ROC-AUC, with SHAP explanations in a Streamlit dashboard.",
      de: "Entscheidungshilfe, die das Patientenaufkommen in der Notaufnahme prognostiziert und stationäre Aufnahmen vorhersagt, um Betten und Personal zu planen. Die Prognosen erreichen ca. 7,3 % MAPE, das Aufnahmemodell 0,84 ROC-AUC, mit SHAP-Erklärungen in einem Streamlit-Dashboard.",
    },
    tags: ["Python", "Prophet", "SARIMA", "scikit-learn", "SHAP", "Streamlit", "FastAPI", "SQLite"],
    github: "https://github.com/pruthvicodes/CapacityIQ",
  },
  {
    slug: "credit-wise",
    title: {
      en: "Credit Wise: loan approval prediction",
      de: "Credit Wise: Vorhersage von Kreditzusagen",
    },
    summary: {
      en: "Loan-approval classifier trained on 1,000 applicants and 20 features. After comparing Logistic Regression, Naive Bayes and KNN, Logistic Regression reached 86.5% accuracy and 0.78 F1 on a held-out test set.",
      de: "Klassifikator für Kreditentscheidungen, trainiert auf 1.000 Anträgen mit 20 Merkmalen. Im Vergleich von Logistischer Regression, Naive Bayes und KNN erreichte die Logistische Regression 86,5 % Accuracy und einen F1-Wert von 0,78 auf zurückgehaltenen Testdaten.",
    },
    tags: ["Python", "scikit-learn", "pandas"],
    github: "https://github.com/pruthvicodes/Creditwise_Loan_Approval",
  },
  {
    slug: "heart-disease-prediction",
    title: {
      en: "Heart disease prediction",
      de: "Vorhersage von Herzerkrankungen",
    },
    summary: {
      en: "Risk classifier built from clinical patient data, with full EDA and preprocessing. Logistic Regression reached 86.8% accuracy and 0.90 recall, catching 45 of 50 true cases in the test set.",
      de: "Risikoklassifikator auf Basis klinischer Patientendaten, mit vollständiger EDA und Vorverarbeitung. Die Logistische Regression erreichte 86,8 % Accuracy und 0,90 Recall: 45 von 50 tatsächlichen Fällen im Testdatensatz wurden erkannt.",
    },
    tags: ["Python", "scikit-learn", "pandas", "Matplotlib"],
    github: "https://github.com/pruthvicodes/Heart-disease-prediction",
  },
];
