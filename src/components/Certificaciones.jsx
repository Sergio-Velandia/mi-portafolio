import "../App.css";
import { FaFilePdf, FaGraduationCap, FaAward, FaLaptopCode, FaMicrosoft, FaExternalLinkAlt, FaChevronDown } from "react-icons/fa";
import { SiGoogle, SiGooglecloud, SiPostman, SiDocker, SiN8N, SiJira } from "react-icons/si";
import { useLang, formatMonth } from "../i18n";
import { visibles } from "../data/certificaciones";

const ICONS = {
  ibm: FaLaptopCode,
  google: SiGoogle,
  googlecloud: SiGooglecloud,
  sena: FaGraduationCap,
  postman: SiPostman,
  award: FaAward,
  microsoft: FaMicrosoft,
  docker: SiDocker,
  n8n: SiN8N,
  jira: SiJira,
};

const TEXT = {
  es: {
    title: "Certificaciones", download: "Descargar PDF", verify: "Verificar en Coursera", verifyShort: "Verificar",
    newTab: "se abre en otra pestaña", certificate: "Certificado", isNew: "Nuevo", inProgress: "En curso",
    pending: "Pendiente", viewProgram: "Ver el programa", includes: "Incluye la especialización",
    progress: (done, total) => `${done} de ${total} cursos`,
    viewCourses: (n) => `Ver los ${n} cursos`,
    types: { curso: "Curso", proyecto: "Proyecto" },
  },
  en: {
    title: "Certifications", download: "Download PDF", verify: "Verify on Coursera", verifyShort: "Verify",
    newTab: "opens in a new tab", certificate: "Certificate", isNew: "New", inProgress: "In progress",
    pending: "Pending", viewProgram: "See the program", includes: "Includes the specialization",
    progress: (done, total) => `${done} of ${total} courses`,
    viewCourses: (n) => `See the ${n} courses`,
    types: { curso: "Course", project: "Project", proyecto: "Project" },
  },
};

// Texto fijo o { es, en }
const tr = (value, lang) => (typeof value === "string" ? value : value[lang]);
const keyOf = (c) => c.verify ?? c.file ?? tr(c.title, "en");
const Icon = ({ type, className = "" }) => {
  const I = ICONS[type] ?? FaAward;
  return <I className={`icono-emisor ${className}`} aria-hidden="true" />;
};
const NewBadge = ({ show, t }) => (show ? <span className="cert-nuevo">{t.isNew}</span> : null);

// Enlace de verificación (Coursera, en otra pestaña) o descarga del PDF
function CertLink({ item, title, t, short = false }) {
  if (item.verify) {
    const label = short ? t.verifyShort : t.verify;
    return (
      <a
        href={item.verify}
        target="_blank"
        rel="noopener noreferrer"
        className="cert-cta"
        aria-label={`${label}: ${title} (${t.newTab})`}
      >
        <FaExternalLinkAlt className="cert-cta-icon" aria-hidden="true" /> {label}
      </a>
    );
  }
  if (item.file) {
    return (
      <a href={item.file} download className="cert-cta" aria-label={`${t.download}: ${title}`}>
        <FaFilePdf className="cert-cta-icon" aria-hidden="true" /> {t.download}
      </a>
    );
  }
  return null;
}

// Lista de cursos de un bloque. Los pendientes se ven atenuados y sin enlace.
function CourseList({ courses, t, lang }) {
  return (
    <ul className="cert-bloque-lista">
      {courses.map((c) => {
        const pendiente = c.done === false;
        return (
          <li key={c.title} className={pendiente ? "is-pendiente" : undefined}>
            <span className="cert-bloque-tipo">{t.types[c.type]}</span>
            <span className="cert-bloque-nombre">
              <span lang="en">{c.title}</span> <NewBadge show={c.isNew} t={t} />
            </span>
            <span className="cert-bloque-fecha">{pendiente ? t.pending : c.date ? formatMonth(c.date, lang) : ""}</span>
            {pendiente ? <span /> : <CertLink item={c} title={c.title} t={t} short />}
          </li>
        );
      })}
    </ul>
  );
}

const Sub = ({ cert, t, lang, className = "" }) => (
  <span className={`cert-cta-sub ${className}`}>
    {cert.issuer ?? t.certificate}, {formatMonth(cert.date, lang)}
  </span>
);

// Tarjeta: un certificado. Si es destacado y trae cursos, se despliegan dentro.
function Card({ cert, t, lang }) {
  const title = tr(cert.title, lang);
  return (
    <div className={`cert-card ${cert.isDestacada ? "cert-card-destacada" : ""} stagger-hidden`}>
      <div className="cert-header">
        <Icon type={cert.iconType} />
        {/* El título se muestra como lo emitió la entidad, con su idioma real */}
        <h3 lang={cert.lang ?? "en"}>{title}</h3>
        <NewBadge show={cert.isNew} t={t} />
      </div>

      {cert.summary && <p className="cert-resumen">{tr(cert.summary, lang)}</p>}

      {cert.includes && (
        <p className="cert-incluye">
          {t.includes} <span lang="en">{cert.includes.title}</span> ({cert.includes.issuer}){" "}
          <CertLink item={cert.includes} title={cert.includes.title} t={t} short />
        </p>
      )}

      {cert.courses && (
        <details className="cert-cursos">
          <summary>
            {t.viewCourses(cert.courses.length)}
            <FaChevronDown className="cert-bloque-flecha" aria-hidden="true" />
          </summary>
          <CourseList courses={cert.courses} t={t} lang={lang} />
        </details>
      )}

      <div className="cert-footer">
        <CertLink item={cert} title={title} t={t} />
        <Sub cert={cert} t={t} lang={lang} />
      </div>
    </div>
  );
}

// Bloque desplegable: un programa o grupo de cursos, cerrado por defecto.
// <details> da teclado, estado abierto/cerrado accesible y funciona sin JavaScript.
function Block({ cert, t, lang }) {
  const title = tr(cert.title, lang);
  return (
    <details className="cert-card cert-bloque stagger-hidden">
      {/* <summary> solo admite texto y encabezados: todo va como hijo directo */}
      <summary className="cert-bloque-summary">
        <Icon type={cert.iconType} className="cert-bloque-icono" />
        <h3 lang={typeof cert.title === "string" ? cert.lang ?? "en" : undefined}>
          {title} <NewBadge show={cert.isNew} t={t} />
        </h3>
        <span className="cert-bloque-resumen">{tr(cert.summary, lang)}</span>
        <FaChevronDown className="cert-bloque-flecha" aria-hidden="true" />
        <Sub cert={cert} t={t} lang={lang} className="cert-bloque-emisor" />
      </summary>

      {(cert.verify || cert.file) && (
        <p className="cert-bloque-enlace">
          <CertLink item={cert} title={title} t={t} />
        </p>
      )}
      <CourseList courses={cert.courses} t={t} lang={lang} />
    </details>
  );
}

// Programa en curso: progreso calculado desde sus cursos, nada escrito a mano.
// Al terminarlo, basta con poner status: "completo" (y isDestacada: true para
// subirlo a la fila de destacados) en src/data/certificaciones.js.
function ProgressCard({ cert, t, lang }) {
  const title = tr(cert.title, lang);
  const total = cert.courses.length;
  const done = cert.courses.filter((c) => c.done !== false).length;
  return (
    <div className="cert-card cert-encurso stagger-hidden">
      <div className="cert-header">
        <Icon type={cert.iconType} />
        <h3 lang="en">{title}</h3>
        <span className="cert-estado">{t.inProgress}</span>
      </div>

      <div className="cert-progreso">
        <span className="cert-progreso-texto">{t.progress(done, total)}</span>
        <span className="cert-progreso-barra" aria-hidden="true">
          <span style={{ transform: `scaleX(${total ? done / total : 0})` }} />
        </span>
      </div>

      <details className="cert-cursos">
        <summary>
          {t.viewCourses(total)}
          <FaChevronDown className="cert-bloque-flecha" aria-hidden="true" />
        </summary>
        <CourseList courses={cert.courses} t={t} lang={lang} />
      </details>

      <div className="cert-footer">
        <a
          href={cert.program}
          target="_blank"
          rel="noopener noreferrer"
          className="cert-cta"
          aria-label={`${t.viewProgram}: ${title} (${t.newTab})`}
        >
          <FaExternalLinkAlt className="cert-cta-icon" aria-hidden="true" /> {t.viewProgram}
        </a>
        <span className="cert-cta-sub">{cert.issuer}</span>
      </div>
    </div>
  );
}

export default function Certificaciones() {
  const { lang } = useLang();
  const t = TEXT[lang];
  const destacadas = visibles.filter((c) => c.isDestacada && c.status === "completo");
  const enCurso = visibles.filter((c) => c.status === "en-curso");
  const resto = visibles.filter((c) => !c.isDestacada && c.status === "completo" && c.type !== "sena");
  const sena = visibles.filter((c) => c.type === "sena");
  const props = { t, lang };

  return (
    <section className="certificaciones" id="certificaciones">
      <div className="certificaciones-inner">

        <div className="cert-header-sec reveal">
          <h2 className="section-title">{t.title}</h2>
        </div>

        {/* 1. Destacados (fila superior, tarjetas más grandes) */}
        <div className="cert-grid cert-grid-destacadas">
          {destacadas.map((c) => <Card key={keyOf(c)} cert={c} {...props} />)}
        </div>

        {/* 2. En curso, 3. programas agrupados, 4. cursos sueltos y 5. SENA,
               en el orden de los datos; los bloques ocupan una fila entera */}
        <div className="cert-grid cert-grid-cursos">
          {enCurso.map((c) => <ProgressCard key={keyOf(c)} cert={c} {...props} />)}
          {resto.map((c) =>
            c.courses ? <Block key={keyOf(c)} cert={c} {...props} /> : <Card key={keyOf(c)} cert={c} {...props} />
          )}
          {sena.map((c) => <Card key={keyOf(c)} cert={c} {...props} />)}
        </div>

      </div>
    </section>
  );
}
