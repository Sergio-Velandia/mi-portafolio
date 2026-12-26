import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

const app = readFileSync(new URL("../App.jsx", import.meta.url), "utf8")
const header = readFileSync(new URL("../components/Header.jsx", import.meta.url), "utf8")

describe("orden de las secciones", () => {
  it("videojuego, animación 3D, open source, luego Vitae Tech, Moss Nexus, Moss, Moss Taste y al final el flujo de n8n", () => {
    const order = ["<RobloxProyecto />", "<Animacion3D />", "<OpenSource />", "<VitaeTechProject />", "<MossNexusProject />", "<MossProject />", "<MossTasteProject />", "<N8nProyecto />", "<Stats />"]
    const positions = order.map((tag) => app.indexOf(tag))
    expect(positions.every((p) => p > 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it("el enlace «Proyectos» del menú lleva al primer proyecto destacado", () => {
    expect(header.match(/href: "#vitae-tech"/g)).toHaveLength(2)
    expect(header).not.toContain("#moss-nexus")
  })

  it("el menú lleva «Open source» entre Experiencia y Proyectos, en los dos idiomas", () => {
    const bloques = header.split("nav: [").slice(1)
    expect(bloques).toHaveLength(2)
    for (const bloque of bloques) {
      const hrefs = [...bloque.split("]")[0].matchAll(/href: "(#[^"]+)"/g)].map((m) => m[1])
      const i = hrefs.indexOf("#roblox")
      expect(hrefs.slice(i, i + 3)).toEqual(["#roblox", "#open-source", "#vitae-tech"])
    }
  })
})
