// Certificados de la sección «Certificaciones», uno por objeto.
//
//   title    título visible (texto, o { es, en } si se traduce)
//   issuer   emisor · date "AAAA-MM" · lang "es" si el título oficial es en español
//   type     "programa" | "especializacion" | "curso" | "proyecto" | "sena"
//   verify   enlace de verificación (Coursera)  · o ·  file   PDF en public/
//   summary  opcional: línea corta bajo el título ({ es, en })
//   courses  opcional: cursos del programa o del bloque desplegable
//            { title, type: "curso" | "proyecto", date?, verify?, file?, done?, isNew? }
//            done: false = pendiente (se ve atenuado y sin enlace)
//   includes opcional: especialización incluida en un programa { title, issuer, file }
//   program  opcional: página del programa (para los que están en curso)
//   isDestacada · isNew (etiqueta «Nuevo») · status "completo" | "en-curso" · visible
//
// La sección se pinta en este orden: destacados, en curso, programas agrupados
// (los que traen courses), cursos sueltos y SENA.
//
// Los de Coursera no tienen PDF en el repositorio: su prueba es el enlace de
// verificación, que lleva el nombre del titular. Las estadísticas los cuentan
// desde aquí (ver src/data/cifras.js).

const base = { isNew: false, status: "completo", visible: true, isDestacada: false }

export const CERTS = [
  // ── 1. Destacados ────────────────────────────────────────────
  // Si son impares, el primero ocupa toda la fila (ver .cert-grid-destacadas).
  {
    ...base,
    title: "Microsoft Full-Stack Developer",
    summary: { es: "Certificado profesional · 12 cursos", en: "Professional Certificate · 12 courses" },
    issuer: "Microsoft · Coursera",
    date: "2026-12",
    type: "programa",
    verify: "https://coursera.org/verify/professional-cert/8ZJJTIQY6VRG",
    iconType: "microsoft",
    isDestacada: true,
    isNew: true,
    courses: [
      { title: "Foundations of Coding Full-Stack", type: "curso" },
      { title: "Introduction to Programming With C#", type: "curso" },
      { title: "Introduction to Web Development", type: "curso" },
      { title: "Blazor for Front-End Development", type: "curso" },
      { title: "Back-End Development with .NET", type: "curso" },
      { title: "Database Integration and Management", type: "curso" },
      { title: "Full-Stack Integration", type: "curso" },
      { title: "Security and Authentication", type: "curso" },
      { title: "Performance Optimization and Scalability", type: "curso" },
      { title: "Data Structures and Algorithms", type: "curso" },
      { title: "Deployment and DevOps", type: "curso" },
      { title: "Full-Stack Developer Capstone Project", type: "curso" },
    ],
  },
  {
    ...base,
    title: "Microsoft Back-End Developer",
    summary: { es: "Certificado profesional · 8 cursos", en: "Professional Certificate · 8 courses" },
    issuer: "Microsoft · Coursera",
    date: "2026-12",
    type: "programa",
    verify: "https://coursera.org/verify/professional-cert/4QCQBW8KCE8H",
    iconType: "microsoft",
    isDestacada: true,
    isNew: true,
    courses: [
      { title: "Foundations of Coding Back-End", type: "curso" },
      { title: "Introduction to Programming With C#", type: "curso" },
      { title: "Back-End Development with .NET", type: "curso" },
      { title: "Database Integration and Management", type: "curso", date: "2026-12", verify: "https://coursera.org/verify/P686KMPYFHB6" },
      { title: "Security and Authentication", type: "curso" },
      { title: "Performance Optimization and Scalability", type: "curso" },
      { title: "Data Structures and Algorithms", type: "curso" },
      { title: "Deployment and DevOps", type: "curso" },
    ],
  },
  // El último curso es solo la preparación del examen PL-300: no es la
  // certificación de Microsoft. No decir en ningún sitio que se tiene.
  {
    ...base,
    title: "Microsoft Power BI Data Analyst",
    summary: { es: "Certificado profesional · 8 cursos", en: "Professional Certificate · 8 courses" },
    issuer: "Microsoft · Coursera",
    date: "2026-12",
    type: "programa",
    verify: "https://coursera.org/verify/professional-cert/F3AYT8PXPHI0",
    iconType: "microsoft",
    isDestacada: true,
    isNew: true,
    courses: [
      { title: "Preparing Data for Analysis with Microsoft Excel", type: "curso" },
      { title: "Harnessing the Power of Data with Power BI", type: "curso" },
      { title: "Extract, Transform and Load Data in Power BI", type: "curso" },
      { title: "Data Modeling in Power BI", type: "curso" },
      { title: "Data Analysis and Visualization with Power BI", type: "curso" },
      { title: "Creative Designing in Power BI", type: "curso" },
      { title: "Deploy and Maintain Power BI Assets and Capstone project", type: "curso" },
      { title: "Microsoft PL-300 Exam Preparation and Practice", type: "curso" },
    ],
  },
  {
    ...base,
    title: "IBM Full-Stack JavaScript Developer",
    issuer: "IBM",
    date: "2026-08",
    type: "programa",
    file: "IBM Full-Stack JavaScript Developer.pdf",
    iconType: "ibm",
    isDestacada: true,
    includes: {
      title: "JavaScript Programming with React, Node & MongoDB",
      issuer: "IBM",
      file: "JavaScript Programming with React, Node & MongoDB.pdf",
    },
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

  // ── 2. En curso ──────────────────────────────────────────────
  // No cuentan en las cifras. Al terminar uno: status: "completo", su verify,
  // done de cada curso e isDestacada: true, y sube solo a Destacados.
  // Ahora no hay ninguno: la sección no se muestra mientras esté vacía.

  // ── 3. Programas agrupados (desplegables, cerrados por defecto) ──
  {
    ...base,
    title: "Microsoft Data Analysis with SQL, Excel & Power BI",
    summary: { es: "Especialización · 5 cursos", en: "Specialization · 5 courses" },
    issuer: "Microsoft · Coursera",
    date: "2026-11",
    type: "especializacion",
    verify: "https://coursera.org/verify/specialization/AV5H9P02DRF6",
    iconType: "microsoft",
    isNew: true,
    courses: [
      { title: "SQL Foundations", type: "curso" },
      { title: "Data Manipulation and Transactions in SQL Server", type: "curso" },
      { title: "Data Cleaning & Processing with Copilot in Excel", type: "curso" },
      { title: "Advanced Data Analysis & Visualization with Copilot in Excel", type: "curso", date: "2026-11", verify: "https://coursera.org/verify/BT8YG96MRJZ3" },
      { title: "Data Analysis and Visualization with Power BI", type: "curso", date: "2026-11", verify: "https://coursera.org/verify/YR507CGAZWDH" },
    ],
  },
  {
    ...base,
    title: "Google AI Essentials",
    summary: { es: "Certificado de Google · incluye el curso 5 del programa", en: "Google certificate · includes course 5 of the program" },
    issuer: "Google",
    date: "2026-08",
    type: "programa",
    file: "Google AI Essentials Certificate.pdf",
    iconType: "google",
    courses: [
      { title: "Stay Ahead of the AI Curve", type: "curso", date: "2026-08", file: "Stay Ahead of the AI Curve.pdf" },
    ],
  },
  // Cursos sueltos de Google Cloud. NO es la certificación «Professional Cloud
  // Database Engineer»: ni el programa completo ni el examen.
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
  {
    ...base,
    title: { es: "Postman: pruebas y automatización de APIs", en: "Postman: API testing and automation" },
    summary: { es: "2 proyectos guiados", en: "2 guided projects" },
    issuer: "Postman",
    date: "2026-08",
    type: "proyecto",
    iconType: "postman",
    courses: [
      { title: "Apply API Testing & Automation with Postman", type: "proyecto", date: "2026-08", file: "Apply API Testing & Automation with Postman.pdf" },
      { title: "Apply Postman APIs for Customer Data", type: "proyecto", date: "2026-08", file: "Apply Postman APIs for Customer Data.pdf" },
    ],
  },

  // ── 4. Cursos sueltos ────────────────────────────────────────
  {
    ...base,
    title: "Agile with Atlassian Jira",
    issuer: "Atlassian · Coursera",
    date: "2026-12",
    type: "curso",
    verify: "https://coursera.org/verify/3VCP8FI4CY1H",
    iconType: "jira",
    isNew: true,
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

  // ── 5. SENA, al final de la sección ──────────────────────────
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
