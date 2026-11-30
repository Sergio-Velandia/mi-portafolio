// Certificados de la sección «Certificaciones». Los de Coursera no tienen PDF
// en el repositorio: su prueba es el enlace de verificación.
// Las estadísticas los cuentan desde aquí (ver src/data/cifras.js).

export const CERTS = [
  {
    title: "IBM Full-Stack JavaScript Developer",
    issuer: "IBM",
    date: "2026-08",
    file: "IBM Full-Stack JavaScript Developer.pdf",
    shortName: "IBM Full-Stack JS",
    iconType: "ibm",
    isDestacada: true,
  },
  {
    title: "Google AI Essentials Certificate",
    issuer: "Google",
    date: "2026-08",
    file: "Google AI Essentials Certificate.pdf",
    shortName: "Google AI Essentials",
    iconType: "google",
    isDestacada: true,
  },
  {
    title: "AI Automation Engineer",
    issuer: null,
    date: "2026-08",
    file: "AI Automation Engineer.pdf",
    shortName: "AI Automation Eng",
    iconType: "award",
    isDestacada: true,
  },
  {
    title: "JavaScript Programming with React, Node",
    issuer: null,
    date: "2026-08",
    file: "JavaScript Programming with React, Node & MongoDB.pdf",
    shortName: "JS Programming",
    iconType: "award",
    isDestacada: false,
  },
  {
    title: "Apply API Testing & Automation with Postman",
    issuer: "Postman",
    date: "2026-08",
    file: "Apply API Testing & Automation with Postman.pdf",
    shortName: "API Testing & Auto",
    iconType: "postman",
    isDestacada: false,
  },
  {
    title: "Apply Postman APIs for Customer Data",
    issuer: "Postman",
    date: "2026-08",
    file: "Apply Postman APIs for Customer Data.pdf",
    shortName: "Postman APIs",
    iconType: "postman",
    isDestacada: false,
  },
  {
    title: "Stay Ahead of the AI Curve",
    issuer: null,
    date: "2026-08",
    file: "Stay Ahead of the AI Curve.pdf",
    shortName: "AI Curve",
    iconType: "award",
    isDestacada: false,
  },
  // Coursera: sin PDF en el repositorio. La prueba es el enlace de verificación,
  // que lleva el nombre del titular.
  {
    title: "Data Analysis and Visualization with Power BI",
    issuer: "Microsoft · Coursera",
    date: "2026-11",
    verify: "https://coursera.org/verify/YR507CGAZWDH",
    iconType: "microsoft",
    isDestacada: false,
  },
  {
    title: "Advanced Data Analysis & Visualization with Copilot in Excel",
    issuer: "Microsoft · Coursera",
    date: "2026-11",
    verify: "https://coursera.org/verify/BT8YG96MRJZ3",
    iconType: "microsoft",
    isDestacada: false,
  },
  {
    title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift",
    issuer: "IBM · Coursera",
    date: "2026-08",
    verify: "https://coursera.org/verify/7NCQV61HPVNC",
    iconType: "docker",
    isDestacada: false,
  },
  {
    title: "Build MCP Automation Projects with n8n: Connect AI Clients",
    issuer: "LearnKartS · Coursera",
    date: "2026-08",
    verify: "https://coursera.org/verify/ZQSFTKR9SSNU",
    iconType: "n8n",
    isDestacada: false,
  },
  // SENA, al final de la sección
  {
    title: "Construcción de Bases de Datos con MySQL",
    lang: "es", // título oficial en español: se marca para los lectores de pantalla
    issuer: "SENA",
    date: "2025-12",
    file: "CONSTRUCCION_DE_BASES_DE_DATOS_CON_MYSQL.pdf",
    shortName: "Bases de Datos MySQL",
    iconType: "sena",
    isDestacada: false,
  },
  {
    title: "Análisis Exploratorio de Datos en Python",
    lang: "es", // título oficial en español: se marca para los lectores de pantalla
    issuer: "SENA",
    date: "2025-09",
    file: "CERTIFICADO_ANALISIS_DE_DATOS_SENA.pdf",
    shortName: "Análisis Datos Python",
    iconType: "sena",
    isDestacada: false,
  },
  {
    title: "Aplicaciones con Interfaz Gráfica en Java",
    lang: "es", // título oficial en español: se marca para los lectores de pantalla
    issuer: "SENA",
    date: "2025-10",
    file: "CERTIFICADO_DE_APLICACIONES_CON_INTERFAZ_GRAFICA.pdf",
    shortName: "Apps Interfaz Java",
    iconType: "sena",
    isDestacada: false,
  },
];

// Bloque desplegable: cursos sueltos de Google Cloud. NO es la certificación
// «Professional Cloud Database Engineer»: ni el programa completo ni el examen.
export const GOOGLE_CLOUD = [
  { title: "Google Cloud Fundamentals: Core Infrastructure", type: "course", date: "2026-08", verify: "https://coursera.org/verify/57AF3WB1AKPD" },
  { title: "Connect an App to a Cloud SQL for PostgreSQL Instance", type: "project", date: "2026-08", verify: "https://coursera.org/verify/ZEA1NX6IOUW2" },
  { title: "Securing a Cloud SQL for PostgreSQL Instance", type: "project", date: "2026-08", verify: "https://coursera.org/verify/FOX7MN6XWHR0" },
  { title: "Configure Replication and Enable Point-in-Time Recovery for Cloud SQL for PostgreSQL", type: "project", date: "2026-08", verify: "https://coursera.org/verify/6TUR8CQLLPTQ" },
  { title: "Deploy a Modern Web App connected to a Cloud Spanner Instance", type: "project", date: "2026-08", verify: "https://coursera.org/verify/IXJIW8X8EYDZ" },
];
