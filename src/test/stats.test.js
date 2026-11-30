import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8")

describe("estadísticas", () => {
  it("«Certificaciones» cuenta lo que muestra la sección: tarjetas y cursos del bloque", () => {
    const source = read("components/Certificaciones.jsx")
    const data = source.slice(source.indexOf("const certsData = ["), source.indexOf("const ICONS_MAP"))
    const tarjetas = (data.match(/^ {4}title: "/gm) ?? []).length
    const bloque = (data.match(/\{ title: "/g) ?? []).length
    expect(tarjetas).toBeGreaterThan(0)
    expect(bloque).toBe(5)

    const stats = read("components/Stats.jsx")
    const valor = Number(stats.match(/label: \{ es: "Certificaciones"[^}]*\},\s*valor: (\d+),/)[1])
    expect(valor).toBe(tarjetas + bloque)
  })
})
