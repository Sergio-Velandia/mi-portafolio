import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { SITES } from "../config/sites"
import { CERTS, completos } from "../data/certificaciones"
import { CIFRAS } from "../data/cifras"
import { EXPERIENCIA, mesesDe } from "../data/experiencia"

const stats = readFileSync(new URL("../components/Stats.jsx", import.meta.url), "utf8")

describe("Mi trayectoria en números", () => {
  it("ninguna cifra está escrita a mano en Stats.jsx", () => {
    expect(stats.match(/valor: CIFRAS\.\w+/g)).toHaveLength(4)
    expect(stats).not.toMatch(/valor: \d/)
    expect(stats).not.toMatch(/sufijo|porcentaje|stat-bar/)
  })

  it("meses: los dos periodos del CV, contando inicio y fin (7 + 7)", () => {
    expect(EXPERIENCIA.map(mesesDe)).toEqual([7, 7])
    expect(CIFRAS.meses).toBe(14)
  })

  it("proyectos publicados: los sitios en vivo del dominio, sin «+»", () => {
    expect(CIFRAS.proyectos).toBe(Object.keys(SITES).length)
  })

  it("certificados: cada programa o bloque cuenta 1, sin sus cursos; en curso y ocultos no cuentan", () => {
    const gc = CERTS.find((c) => c.iconType === "googlecloud")
    expect(gc.courses).toHaveLength(5)
    expect(CIFRAS.certificados).toBe(completos.length)
    expect(completos.every((c) => c.visible && c.status === "completo")).toBe(true)
    expect(CERTS.filter((c) => c.issuer === "SENA")).toHaveLength(3)
  })

  it("diciembre de 2026: 13 certificados, agrupados por emisor", () => {
    expect(CIFRAS.certificados).toBe(13)
    expect(Object.fromEntries(CIFRAS.certsPorEmisor.map((g) => [g.grupo, g.n]))).toEqual({
      IBM: 2, Google: 2, Microsoft: 2, Postman: 1, SENA: 3, otros: 3,
    })
  })

  it("flujos de Moss Nexus: 13, con 9 verificados", () => {
    expect([CIFRAS.flujos, CIFRAS.flujosProbados]).toEqual([13, 9])
  })
})

describe("gráficos de unidades: un cuadro por cada cosa contada", () => {
  const suma = (lista) => lista.reduce((t, x) => t + x, 0)

  it("los meses de cada periodo suman el total", () => {
    expect(suma(CIFRAS.periodos.map((p) => p.meses))).toBe(CIFRAS.meses)
  })

  it("hay una píldora por cada proyecto publicado", () => {
    expect(CIFRAS.sitios).toHaveLength(CIFRAS.proyectos)
  })

  it("los grupos por emisor suman los certificados, sin grupos vacíos", () => {
    expect(suma(CIFRAS.certsPorEmisor.map((g) => g.n))).toBe(CIFRAS.certificados)
    expect(CIFRAS.certsPorEmisor.every((g) => g.n > 0)).toBe(true)
    expect(CIFRAS.certsPorEmisor.find((g) => g.grupo === "SENA").n).toBe(3)
  })

  it("los cuadros de flujos son los verificados más los que faltan", () => {
    expect(stats).toContain("CIFRAS.flujos - CIFRAS.flujosProbados")
  })

  it("con movimiento reducido no hay entrada escalonada", () => {
    const css = readFileSync(new URL("../App.css", import.meta.url), "utf8")
    expect(css).toMatch(/\.stat-unit, \.stat-sites li \{ transition-delay: 0s !important;/)
  })
})
