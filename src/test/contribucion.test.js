import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { SITES } from "../config/sites"
import { CONTRIBUCION } from "../data/contribucion"
import { formatMonth } from "../i18n"

const componente = readFileSync(new URL("../components/ContribucionOpenSource.jsx", import.meta.url), "utf8")

describe("contribución open source", () => {
  it("enlaza al pull request integrado en agents-md-pack, de diciembre de 2026", () => {
    expect(CONTRIBUCION.url).toBe("https://github.com/jains99/agents-md-pack/pull/22")
    expect(formatMonth(CONTRIBUCION.fecha, "es")).toBe("diciembre de 2026")
    expect(formatMonth(CONTRIBUCION.fecha, "en")).toBe("December 2026")
  })

  it("tiene los textos aprobados en español e inglés", () => {
    const { es, en } = CONTRIBUCION.text
    expect(es.title.join("")).toBe("Contribución open source: agents-md-pack")
    expect(en.title.join("")).toBe("Open source contribution: agents-md-pack")
    expect(es.link).toBe("Ver el pull request")
    expect(en.link).toBe("View the pull request")
    expect(es.desc).toMatch(/^Escribí el ejemplo de guía para proyectos ASP\.NET Core y \.NET 10 .* lo integró\.$/)
    expect(en.desc).toMatch(/^I wrote the ASP\.NET Core and \.NET 10 example .* he merged it\.$/)
  })

  it("no se presenta como proyecto propio", () => {
    // No usa la plantilla de proyectos ni cuenta en «Proyectos publicados»
    expect(componente).not.toMatch(/ProjectShowcase/)
    expect(JSON.stringify(SITES)).not.toMatch(/agents-md-pack/)
  })
})
