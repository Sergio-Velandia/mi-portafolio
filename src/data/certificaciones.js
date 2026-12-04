// Certificados de la sección «Certificaciones», uno por objeto.
//
//   title    título visible (texto, o { es, en } si se traduce)
//   issuer   emisor · date "AAAA-MM" · lang "es" si el título oficial es en español
//   type     "programa" | "especializacion" | "curso" | "proyecto" | "sena"
//   verify   enlace de verificación (Coursera)  · o ·  file   PDF en public/
//   courses  opcional: cursos de un bloque desplegable
//            { title, type: "curso" | "proyecto", date?, verify?, file?, done?, isNew? }
//            done: false = pendiente (se ve atenuado y sin enlace)
//   isDestacada · isNew (etiqueta «Nuevo») · status "completo" | "en-curso" · visible
//
// Los de Coursera no tienen PDF en el repositorio: su prueba es el enlace de
// verificación, que lleva el nombre del titular. Las estadísticas los cuentan
// desde aquí (ver src/data/cifras.js).

const base = { isNew: false, status: "completo", visible: true, isDestacada: false }

export const CERTS = [
  {
    ...base,
    title: "IBM Full-Stack JavaScript Developer",
    issuer: "IBM",
    date: "2026-08",
    type: "programa",
    file: "IBM Full-Stack JavaScript Developer.pdf",
    iconType: "ibm",
    isDestacada: true,
  },
  {
    ...base,
    title: "Google AI Essentials Certificate",
    issuer: "Google",
    date: "2026-08",
    type: "programa",
    file: "Google AI Essentials Certificate.pdf",
    iconType: "google",
    isDestacada: true,
  },
  {
    ...base,
    title: "AI Automation Engineer",
    issuer: null,
    date: "2026-08",
    type: "programa",
    file: "AI Automation Engineer.pdf",
    iconType: "award",
    isDestacada: true,
  },
  {
    ...base,
    title: "JavaScript Programming with React, Node",
    issuer: null,
    date: "2026-08",
    type: "especializacion",
    file: "JavaScript Programming with React, Node & MongoDB.pdf",
    iconType: "award",
  },
  {
    ...base,
    title: "Apply API Testing & Automation with Postman",
    issuer: "Postman",
    date: "2026-08",
    type: "proyecto",
    file: "Apply API Testing & Automation with Postman.pdf",
    iconType: "postman",
  },
  {
    ...base,
    title: "Apply Postman APIs for Customer Data",
    issuer: "Postman",
    date: "2026-08",
    type: "proyecto",
    file: "Apply Postman APIs for Customer Data.pdf",
    iconType: "postman",
  },
  {
    ...base,
    title: "Stay Ahead of the AI Curve",
    issuer: null,
    date: "2026-08",
    type: "curso",
    file: "Stay Ahead of the AI Curve.pdf",
    iconType: "award",
  },
  {
    ...base,
    title: "Data Analysis and Visualization with Power BI",
    issuer: "Microsoft · Coursera",
    date: "2026-11",
    type: "curso",
    verify: "https://coursera.org/verify/YR507CGAZWDH",
    iconType: "microsoft",
  },
  {
    ...base,
    title: "Advanced Data Analysis & Visualization with Copilot in Excel",
    issuer: "Microsoft · Coursera",
    date: "2026-11",
    type: "curso",
    verify: "https://coursera.org/verify/BT8YG96MRJZ3",
    iconType: "microsoft",
  },
  {
    ...base,
    title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift",
    issuer: "IBM · Coursera",
    date: "2026-08",
    type: "curso",
    verify: "https://coursera.org/verify/7NCQV61HPVNC",
    iconType: "docker",
  },
  {
    ...base,
    title: "Build MCP Automation Projects with n8n: Connect AI Clients",
    issuer: "LearnKartS · Coursera",
    date: "2026-08",
    type: "curso",
    verify: "https://coursera.org/verify/ZQSFTKR9SSNU",
    iconType: "n8n",
  },
  // Bloque desplegable: cursos sueltos de Google Cloud. NO es la certificación
  // «Professional Cloud Database Engineer»: ni el programa completo ni el examen.
  {
    ...base,
    title: { es: "Google Cloud: bases de datos en la nube", en: "Google Cloud: cloud databases" },
    summary: {
      es: "Cloud SQL para PostgreSQL y Cloud Spanner · 5 certificados",
      en: "Cloud SQL for PostgreSQL and Cloud Spanner · 5 certificates",
    },
    issuer: "Google Cloud · Coursera",
    date: "2026-08",
    type: "programa",
    iconType: "googlecloud",
    courses: [
      { title: "Google Cloud Fundamentals: Core Infrastructure", type: "curso", date: "2026-08", verify: "https://coursera.org/verify/57AF3WB1AKPD" },
      { title: "Connect an App to a Cloud SQL for PostgreSQL Instance", type: "proyecto", date: "2026-08", verify: "https://coursera.org/verify/ZEA1NX6IOUW2" },
      { title: "Securing a Cloud SQL for PostgreSQL Instance", type: "proyecto", date: "2026-08", verify: "https://coursera.org/verify/FOX7MN6XWHR0" },
      { title: "Configure Replication and Enable Point-in-Time Recovery for Cloud SQL for PostgreSQL", type: "proyecto", date: "2026-08", verify: "https://coursera.org/verify/6TUR8CQLLPTQ" },
      { title: "Deploy a Modern Web App connected to a Cloud Spanner Instance", type: "proyecto", date: "2026-08", verify: "https://coursera.org/verify/IXJIW8X8EYDZ" },
    ],
  },
  // SENA, al final de la sección
  {
    ...base,
    title: "Construcción de Bases de Datos con MySQL",
    lang: "es", // título oficial en español: se marca para los lectores de pantalla
    issuer: "SENA",
    date: "2025-12",
    type: "sena",
    file: "CONSTRUCCION_DE_BASES_DE_DATOS_CON_MYSQL.pdf",
    iconType: "sena",
  },
  {
    ...base,
    title: "Análisis Exploratorio de Datos en Python",
    lang: "es", // título oficial en español: se marca para los lectores de pantalla
    issuer: "SENA",
    date: "2025-09",
    type: "sena",
    file: "CERTIFICADO_ANALISIS_DE_DATOS_SENA.pdf",
    iconType: "sena",
  },
  {
    ...base,
    title: "Aplicaciones con Interfaz Gráfica en Java",
    lang: "es", // título oficial en español: se marca para los lectores de pantalla
    issuer: "SENA",
    date: "2025-10",
    type: "sena",
    file: "CERTIFICADO_DE_APLICACIONES_CON_INTERFAZ_GRAFICA.pdf",
    iconType: "sena",
  },
]

// Lo que se muestra y lo que cuenta: visibles; los programas en curso no cuentan
export const visibles = CERTS.filter((c) => c.visible)
export const completos = visibles.filter((c) => c.status === "completo")
