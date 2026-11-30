import "../App.css";
import { FaFilePdf, FaGraduationCap, FaAward, FaLaptopCode, FaMicrosoft, FaExternalLinkAlt, FaChevronDown } from "react-icons/fa";
import { SiGoogle, SiGooglecloud, SiPostman, SiDocker, SiN8N } from "react-icons/si";
import { useLang, formatMonth } from "../i18n";
import { CERTS, GOOGLE_CLOUD } from "../data/certificaciones";

const ICONS_MAP = {
  ibm: <FaLaptopCode className="icono-emisor" aria-hidden="true" />,
  google: <SiGoogle className="icono-emisor" aria-hidden="true" />,
  sena: <FaGraduationCap className="icono-emisor" aria-hidden="true" />,
  postman: <SiPostman className="icono-emisor" aria-hidden="true" />,
  award: <FaAward className="icono-emisor" aria-hidden="true" />,
  microsoft: <FaMicrosoft className="icono-emisor" aria-hidden="true" />,
  docker: <SiDocker className="icono-emisor" aria-hidden="true" />,
  n8n: <SiN8N className="icono-emisor" aria-hidden="true" />,
};

const TEXT = {
  es: {
    title: "Certificaciones", download: "Descargar PDF", verify: "Verificar en Coursera", verifyShort: "Verificar",
    newTab: "se abre en otra pestaña", certificate: "Certificado",
    gcTitle: "Google Cloud: bases de datos en la nube",
    gcSummary: `Cloud SQL para PostgreSQL y Cloud Spanner · ${GOOGLE_CLOUD.length} certificados`,
    types: { course: "Curso", project: "Proyecto" },
  },
  en: {
    title: "Certifications", download: "Download PDF", verify: "Verify on Coursera", verifyShort: "Verify",
    newTab: "opens in a new tab", certificate: "Certificate",
    gcTitle: "Google Cloud: cloud databases",
    gcSummary: `Cloud SQL for PostgreSQL and Cloud Spanner · ${GOOGLE_CLOUD.length} certificates`,
    types: { course: "Course", project: "Project" },
  },
};

// Una tarjeta que se abre para mostrar los cursos de Google Cloud.
// <details> da teclado, estado abierto/cerrado accesible y funciona sin JavaScript.
function GoogleCloudBlock({ t, lang }) {
  return (
    <details className="cert-card cert-bloque stagger-hidden">
      {/* <summary> solo admite texto y encabezados: todo va como hijo directo */}
      <summary className="cert-bloque-summary">
        <SiGooglecloud className="icono-emisor cert-bloque-icono" aria-hidden="true" />
        <h3>{t.gcTitle}</h3>
        <span className="cert-bloque-resumen">{t.gcSummary}</span>
        <FaChevronDown className="cert-bloque-flecha" aria-hidden="true" />
        <span className="cert-cta-sub cert-bloque-emisor">Google Cloud · Coursera, {formatMonth("2026-08", lang)}</span>
      </summary>

      <ul className="cert-bloque-lista">
        {GOOGLE_CLOUD.map((c) => (
          <li key={c.verify}>
            <span className="cert-bloque-tipo">{t.types[c.type]}</span>
            <span className="cert-bloque-nombre" lang="en">{c.title}</span>
            <span className="cert-bloque-fecha">{formatMonth(c.date, lang)}</span>
            <a
              href={c.verify}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-cta"
              aria-label={`${t.verifyShort}: ${c.title} (${t.newTab})`}
            >
              <FaExternalLinkAlt className="cert-cta-icon" aria-hidden="true" /> {t.verifyShort}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

// PDF del repositorio o, en los de Coursera, su enlace de verificación
function CertLink({ cert, t }) {
  if (cert.verify) {
    return (
      <a
        href={cert.verify}
        target="_blank"
        rel="noopener noreferrer"
        className="cert-cta"
        aria-label={`${t.verify}: ${cert.title} (${t.newTab})`}
      >
        <FaExternalLinkAlt className="cert-cta-icon" aria-hidden="true" /> {t.verify}
      </a>
    );
  }
  return (
    <a href={cert.file} download className="cert-cta" aria-label={`${t.download}: ${cert.title}`}>
      <FaFilePdf className="cert-cta-icon" aria-hidden="true" /> {t.download}
    </a>
  );
}

export default function Certificaciones() {
  const { lang } = useLang();
  const t = TEXT[lang];
  const destacadas = CERTS.filter((c) => c.isDestacada);
  const cursos = CERTS.filter((c) => !c.isDestacada && c.issuer !== "SENA");
  const sena = CERTS.filter((c) => c.issuer === "SENA");

  const renderCard = (cert) => (
    <div key={cert.file ?? cert.verify} className={`cert-card ${cert.isDestacada ? 'cert-card-destacada' : ''} stagger-hidden`}>
      <div className="cert-header">
        {ICONS_MAP[cert.iconType]}
        {/* El título se muestra como lo emitió la entidad, con su idioma real */}
        <h3 lang={cert.lang ?? "en"}>{cert.title}</h3>
      </div>

      <div className="cert-footer">
        <CertLink cert={cert} t={t} />
        <span className="cert-cta-sub">
          {cert.issuer ?? t.certificate}, {formatMonth(cert.date, lang)}
        </span>
      </div>
    </div>
  );

  return (
    <section className="certificaciones" id="certificaciones">
      <div className="certificaciones-inner">

        <div className="cert-header-sec reveal">
          <h2 className="section-title">{t.title}</h2>
        </div>

        {/* 1. Certificaciones Destacadas (fila superior, tarjetas más grandes) */}
        <div className="cert-grid cert-grid-destacadas">
          {destacadas.map(renderCard)}
        </div>

        {/* 2. Cursos y otras certificaciones (grid compacto); el bloque de
               Google Cloud ocupa una fila entera y el SENA queda al final */}
        <div className="cert-grid cert-grid-cursos">
          {cursos.map(renderCard)}
          <GoogleCloudBlock t={t} lang={lang} />
          {sena.map(renderCard)}
        </div>

      </div>
    </section>
  );
}