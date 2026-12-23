export type Certification = {
  title: string; // keep the official name, e.g. "Goethe-Zertifikat A1: Start Deutsch 1"
  issuer: string;
  year: number;
  url?: string; // optional: a web link, or a file you put in public/certificates/
};

// ✏️  TO ADD A CERTIFICATE: copy the template below, paste it at the top of the list,
// remove the // at the start of each line, and fill it in. Newest first.
//
// To show the certificate itself: put the PDF or image in the folder public/certificates/
// (e.g. public/certificates/goethe-a1.pdf) and set url to "/certificates/goethe-a1.pdf".
// Leave the url line out if you don't want to show it.
//
//   {
//     title: "Goethe-Zertifikat A1: Start Deutsch 1",
//     issuer: "Goethe-Institut",
//     year: 2026,
//     url: "/certificates/goethe-a1.pdf",
//   },

export const certifications: Certification[] = [
  {
    title: "Complete MLOps Bootcamp With 10+ End To End ML Projects",
    issuer: "Krish Naik · Udemy",
    year: 2026,
    url: "https://ude.my/UC-279c1e1d-1499-46af-ac0a-af1bd1de2e12",
  },
  {
    title: "Machine Learning Essentials for Business and Technical Decision Makers",
    issuer: "AWS Training & Certification",
    year: 2026,
    url: "/certificates/aws-ml-essentials.pdf",
  },
  {
    title: "SQL (Intermediate)",
    issuer: "HackerRank",
    year: 2026,
    url: "/certificates/hackerrank-sql-intermediate.pdf",
  },
  {
    title: "SQL (Basic)",
    issuer: "HackerRank",
    year: 2026,
    url: "/certificates/hackerrank-sql-basic.pdf",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte · Forage",
    year: 2025,
    url: "/certificates/deloitte-data-analytics-job-simulation.pdf",
  },
  {
    title: "Smart India Hackathon 2025: Internal Hackathon TechCombat 4.0 (Team MindSpark)",
    issuer: "Dr. D. Y. Patil Institute of Engineering, Management and Research",
    year: 2025,
    url: "/certificates/sih-techcombat-2025.pdf",
  },
  {
    title: "Fundamentals of Machine Learning and Artificial Intelligence",
    issuer: "AWS Training & Certification",
    year: 2025,
    url: "/certificates/aws-fundamentals-ml-ai.pdf",
  },
  {
    title: "Agentic AI for Everyone",
    issuer: "Progression School",
    year: 2025,
    url: "/certificates/progression-school-agentic-ai.png",
  },
];
