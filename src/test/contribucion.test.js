import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { SITES } from "../config/sites"
import { CONTRIBUCIONES } from "../data/contribucion"
import { formatMonth } from "../i18n"

const componente = readFileSync(new URL("../components/OpenSource.jsx", import.meta.url), "utf8")

describe("open source: aportes a otros proyectos", () => {
  it("cada aporte tiene la misma forma y enlaces https", () => {
    expect(CONTRIBUCIONES.length).toBeGreaterThan(0)
    for (const c of CONTRIBUCIONES) {
      expect(Object.keys(c).filter((k) => k !== "historia").sort()).toEqual(["fecha", "id", "pr", "repo", "stack", "text"])
      expect(c.fecha).toMatch(/^\d{4}-\d{2}$/)
      expect(c.pr).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+\/pull\/\d+$/)
      if (c.historia) expect(c.historia).toMatch(/^https:\/\//)
      expect(c.stack.length).toBeGreaterThan(0)
      expect(Object.keys(c.text).sort()).toEqual(["en", "es"])
    }
    expect(new Set(CONTRIBUCIONES.map((c) => c.id)).size).toBe(CONTRIBUCIONES.length)
  })

  it("va del más reciente al más antiguo", () => {
    const fechas = CONTRIBUCIONES.map((c) => c.fecha)
    expect([...fechas].sort().reverse()).toEqual(fechas)
  })

  it("el primer aporte es agents-md-pack, de diciembre de 2026, con los textos aprobados", () => {
    const c = CONTRIBUCIONES.find((x) => x.id === "agents-md-pack-22")
    expect(c.repo).toBe("agents-md-pack")
    expect(formatMonth(c.fecha, "es")).toBe("diciembre de 2026")
    expect(formatMonth(c.fecha, "en")).toBe("December 2026")
    expect(c.stack).toEqual(["ASP.NET Core", ".NET 10", "EF Core", "PostgreSQL"])
    expect(c.pr).toBe("https://github.com/jains99/agents-md-pack/pull/22")
    expect(c.historia).toBe("https://sergio-velandia.dev/Moss/bitacora/mi-primer-pull-request-aceptado")
    expect(c.text.es).toBe("Escribí el ejemplo de guía para proyectos ASP.NET Core y .NET 10 de una librería pública de archivos AGENTS.md. El autor lo revisó, apliqué su corrección y lo integró.")
    expect(c.text.en).toBe("I wrote the ASP.NET Core and .NET 10 example for a public library of AGENTS.md files. The author reviewed it, I applied his feedback and he merged it.")
  })

  it("encabezado, estado y enlaces en los dos idiomas", () => {
    for (const s of ['title: "Aportes a otros proyectos"', 'title: "Contributions to other projects"',
      'intro: "Contribuciones revisadas e integradas por los autores de cada proyecto."',
      `intro: "Contributions reviewed and merged by each project's author."`,
      'estado: "Integrado"', 'estado: "Merged"', 'pr: "Ver el pull request"', 'pr: "View the pull request"',
      'historia: "Leer cómo fue"', 'historia: "Read the story (in Spanish)"']) {
      expect(componente).toContain(s)
    }
  })

  it("no se presenta como proyecto propio", () => {
    expect(componente).not.toMatch(/ProjectShowcase|<img/)
    expect(JSON.stringify(SITES)).not.toMatch(/agents-md-pack/)
    expect(componente).not.toMatch(/próximamente|coming soon/i)
  })
})
