// Aportes open source a proyectos ajenos, del más reciente al más antiguo.
// Para sumar uno, agrega un objeto al inicio de la lista con la misma forma.
// Solo van aportes revisados e integrados por el autor del proyecto: la
// sección los presenta así («Integrado» / «Merged»).
// `historia` es opcional: un artículo que cuente cómo fue el aporte.
export const CONTRIBUCIONES = [
  {
    // github.com/jains99/agents-md-pack/pull/22, «Add ASP.NET Core example»,
    // integrado el 25 de diciembre de 2026 (UTC; el 24 en Colombia).
    id: "agents-md-pack-22",
    repo: "agents-md-pack",
    fecha: "2026-12", // con formatMonth: «diciembre de 2026» / «December 2026»
    stack: ["ASP.NET Core", ".NET 10", "EF Core", "PostgreSQL"],
    pr: "https://github.com/jains99/agents-md-pack/pull/22",
    historia: "https://sergio-velandia.dev/Moss/bitacora/mi-primer-pull-request-aceptado",
    text: {
      es: "Escribí el ejemplo de guía para proyectos ASP.NET Core y .NET 10 de una librería pública de archivos AGENTS.md. El autor lo revisó, apliqué su corrección y lo integró.",
      en: "I wrote the ASP.NET Core and .NET 10 example for a public library of AGENTS.md files. The author reviewed it, I applied his feedback and he merged it.",
    },
  },
]
