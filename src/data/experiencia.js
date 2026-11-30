// Periodos de experiencia profesional, iguales al CV. Los meses de las
// estadísticas se calculan desde aquí (ver src/data/cifras.js).
export const EXPERIENCIA = [
  { id: "roblox", inicio: "2025-01", fin: "2025-07" },        // desarrollador de videojuegos, prestación de servicios
  { id: "animacion-3d", inicio: "2026-01", fin: "2026-07" },  // animador 3D independiente
]

// Meses de un periodo, contando el mes de inicio y el de fin
export function mesesDe({ inicio, fin }) {
  const [ai, mi] = inicio.split("-").map(Number)
  const [af, mf] = fin.split("-").map(Number)
  return (af - ai) * 12 + (mf - mi) + 1
}
