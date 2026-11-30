import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { SITES } from "../config/sites"
import { CERTS, GOOGLE_CLOUD } from "../data/certificaciones"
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

  it("certificados: cada tarjeta cuenta 1 y el bloque de Google Cloud cuenta 1, no 5", () => {
    expect(GOOGLE_CLOUD).toHaveLength(5)
    expect(CIFRAS.certificados).toBe(CERTS.length + 1)
    expect(CERTS.filter((c) => c.issuer === "SENA")).toHaveLength(3)
  })

  it("flujos de Moss Nexus: 13, con 9 verificados", () => {
    expect([CIFRAS.flujos, CIFRAS.flujosProbados]).toEqual([13, 9])
  })
})
