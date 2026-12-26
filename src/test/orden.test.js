import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

const app = readFileSync(new URL("../App.jsx", import.meta.url), "utf8")
const header = readFileSync(new URL("../components/Header.jsx", import.meta.url), "utf8")

describe("orden de las secciones", () => {
  it("videojuego, animación 3D, luego Vitae Tech, Moss Nexus, Moss, Moss Taste, el flujo de n8n y la contribución open source", () => {
    const order = ["<RobloxProyecto />", "<Animacion3D />", "<VitaeTechProject />", "<MossNexusProject />", "<MossProject />", "<MossTasteProject />", "<N8nProyecto />", "<ContribucionOpenSource />", "<Stats />"]
    const positions = order.map((tag) => app.indexOf(tag))
    expect(positions.every((p) => p > 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it("el enlace «Proyectos» del menú lleva al primer proyecto destacado", () => {
    expect(header.match(/href: "#vitae-tech"/g)).toHaveLength(2)
    expect(header).not.toContain("#moss-nexus")
  })
})
