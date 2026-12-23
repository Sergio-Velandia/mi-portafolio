import VitaeFicha from "../assets/vitae-ficha.webp"
import VitaePanel from "../assets/vitae-panel.webp"
import VitaeCelular from "../assets/vitae-celular.webp"
import VitaeOrden from "../assets/vitae-orden.webp"

// Vitae Tech v0.4.0, trabajo de grado. Fuentes, en su repositorio:
//   - README.md: qué hace cada fase, el estado (4 de 8 fases) y el stack.
//   - docs/trazabilidad.md: el QR se escaneó con un celular real el 2026-12-20.
//   - docs/guia-de-estudio.md, sección 8: en la 0.4.0 hay 301 pruebas del
//     backend, 245 del frontend y 13 de punta a punta (559 en total). Contar
//     el código da menos, porque las pruebas con varios datos corren una vez
//     por cada dato.
// Las capturas son de docs/img, con datos ficticios.
// No tiene sitio en vivo: no va en SITES (esa lista cuenta los sitios publicados)
// y la sección solo enlaza el código. La licencia está por decidir: no se menciona.
export const VITAE = {
  id: "vitae-tech",
  variant: "vitae",
  images: [VitaeFicha, VitaePanel, VitaeCelular, VitaeOrden],
  width: 1280,
  height: 800,
  stack: ["C#", "ASP.NET Core", "EF Core", "PostgreSQL", "React", "TypeScript", "Docker"],
  repoUrl: "https://github.com/Sergio-Velandia/Vitae-Tech",
  text: {
    es: {
      label: "Trabajo de grado",
      status: "En desarrollo · v0.4.0",
      title: "Vitae Tech, la hoja de vida de cada equipo de cómputo",
      intro: "Una API en ASP.NET Core y una aplicación web en React, pensada primero para el celular, con la que un técnico independiente lleva la historia de cada equipo que atiende.",
      heading: "Todo lo que le pasa a un equipo, en un solo lugar",
      p1: "Registra qué equipo es, a quién pertenece y todo lo que le ha pasado: alta, servicios por etapas (Ingreso, Diagnóstico, Tratamiento y Entrega), cambios de componente, correcciones y baja. El técnico administra a sus clientes, empresas o personas naturales, y cada cliente consulta solo sus equipos.",
      p2: ["En desarrollo:", " van 4 de 8 fases. El trabajo de grado son las fases 1 a 6; faltan la parte legal, la publicación y la recuperación de la contraseña por correo. Por eso aún no tiene sitio en vivo."],
      github: "Ver código en GitHub",
      gallery: "Capturas de Vitae Tech",
      view: "Ver captura",
      capturas: [
        { label: "Hoja de vida", alt: "Hoja de vida de un portátil ficticio en tema oscuro: el código VT-TREB0001, el estado Activo, el servicio en curso con sus 4 etapas, la etiqueta de activo con su QR y los datos del equipo" },
        { label: "Panel",        alt: "Panel del técnico con datos ficticios: equipos por revisar, servicios en curso con sus 4 etapas y equipos con más de 6 meses sin servicio" },
        { label: "Celular",      alt: "La app en un celular, en tres pantallas: la hoja de vida con el servicio en curso, el formulario del Tratamiento y, en tema claro, la línea de vida" },
        { label: "Orden en PDF", alt: "Primera página de una orden de servicio en PDF con datos ficticios: número de orden, sello Entregado, cliente, equipo y lo registrado en cada etapa" },
      ],
      pilares: [
        { nombre: "Cada empresa ve solo lo suyo", desc: "El aislamiento vive en un solo lugar, los filtros globales de EF Core: un equipo de otra empresa responde 404, como si no existiera." },
        { nombre: "Historial que no se borra",    desc: "PostgreSQL impide editar o borrar eventos; una corrección guarda la versión anterior y el motivo." },
        { nombre: "Más de 550 pruebas",           desc: "559 en la v0.4.0: 301 del backend con xUnit contra PostgreSQL real, 245 del frontend con Vitest y 13 de punta a punta en Playwright, con revisión de accesibilidad. Todas corren en la CI." },
        { nombre: "PDF y QR",                     desc: "Historial y orden de servicio en PDF, y una etiqueta con QR que abre la hoja de vida del equipo, probada con un celular real." },
      ],
    },
    en: {
      label: "Degree project",
      status: "In development · v0.4.0",
      title: "Vitae Tech, a service record for every computer",
      intro: "An ASP.NET Core API and a mobile-first React web app that an independent technician uses to keep the full history of every computer they service.",
      heading: "Everything that happens to a computer, in one place",
      p1: "It records what each computer is, who owns it and everything that has happened to it: registration, services in stages (Intake, Diagnosis, Treatment and Delivery), component changes, corrections and retirement. The technician manages their clients, companies or individuals, and each client only sees their own computers.",
      p2: ["In development:", " 4 of 8 phases are done. The degree project covers phases 1 to 6; the legal phase, deployment and password recovery by email are still to come. That is why there is no live site yet."],
      github: "View code on GitHub",
      gallery: "Vitae Tech screenshots",
      view: "Show screenshot",
      capturas: [
        { label: "Service record", alt: "Service record of a fictional laptop in dark mode: the code VT-TREB0001, the Active status, the ongoing service with its 4 stages, the asset tag with its QR code and the computer details" },
        { label: "Dashboard",      alt: "Technician dashboard with fictional data: computers to review, ongoing services with their 4 stages and computers with no service in over 6 months" },
        { label: "Mobile",         alt: "The app on a phone, in three screens: the service record with the ongoing service, the Treatment form and, in light mode, the timeline" },
        { label: "PDF work order", alt: "First page of a PDF work order with fictional data: order number, Delivered stamp, client, computer and what was recorded at each stage" },
      ],
      pilares: [
        { nombre: "Each company sees only its own", desc: "Isolation lives in one place, EF Core global query filters: a computer from another company returns 404, as if it didn't exist." },
        { nombre: "History that can't be erased",   desc: "PostgreSQL blocks editing or deleting events; a correction keeps the previous version and the reason." },
        { nombre: "Over 550 tests",                 desc: "559 in v0.4.0: 301 backend tests with xUnit against a real PostgreSQL, 245 frontend tests with Vitest and 13 end-to-end tests in Playwright, with accessibility checks. All of them run in CI." },
        { nombre: "PDF and QR",                     desc: "Service history and work order as PDFs, and a QR asset tag that opens the computer's service record, tested with a real phone." },
      ],
    },
  },
}
