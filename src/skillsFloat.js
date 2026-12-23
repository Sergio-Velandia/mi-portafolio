// ============================================================
// skillsFloat.js — Lógica exclusiva de la sección Habilidades
// ============================================================
// Al pasar sobre una tarjeta, su relieve toma el color de marca; al entrar
// en pantalla, las tarjetas aparecen escalonadas.
// Los íconos flotantes de fondo se quitaron en 1.9.2: se veían como
// siluetas detrás de las tarjetas y repetían el ícono de cada una.
// ============================================================

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Mapa de colores de marca por tech key — fuente única de verdad.
// Se inyecta como CSS custom property --tech-color por JS.
export const TECH_COLORS = {
  typescript:  '#3178c6',
  javascript:  '#f7df1e',
  react:       '#61dafb',
  tailwind:    '#38bdf8',
  nodejs:      '#3c873a',
  dotnet:      '#512bd4',
  firebase:    '#FFCA28',
  postgresql:  '#336791',
  mysql:       '#4479a1',
  sqlserver:   '#cc2927',
  mongodb:     '#47A248',
  n8n:         '#ff6a00',
  agentesia:   '#7e22ce',
  apisrest:    '#00a2ff',
  postman:     '#FF6C37',
  googlecloud: '#4285f4',
  powerbi:     '#f2c811',
  jira:        '#2684ff',
  docker:      '#2496ED',
  vitest:      '#6e9f18',
  xunit:       '#7a5cd6',
  playwright:  '#2ead33',
  git:         '#f1502f',
}

// ── 1. HOVER: color de marca en el relieve de la tarjeta ──────
export function initSkillsHoverLink() {
  const cards = document.querySelectorAll('.habilidad-card[data-tech]')
  cards.forEach((card) => {
    const brandColor = TECH_COLORS[card.dataset.tech] ?? 'var(--text-secondary)'
    card.addEventListener('mouseenter', () => {
      card.style.setProperty('--tech-color', brandColor)
      card.classList.add('habilidad-card--active')
    })
    card.addEventListener('mouseleave', () => {
      card.classList.remove('habilidad-card--active')
    })
  })
}

// ── 2. REVEAL DE CARDS + PULSO DEL DOT ───────────────────────
export function initSkillsDotPulse() {
  const cards = document.querySelectorAll('.habilidades .habilidad-card')
  if (!cards.length) return

  if (reduced()) {
    cards.forEach((card) => {
      card.classList.add('card-blur-in', 'stagger-visible', 'card-blur-visible')
      const dot = card.querySelector('.skill-dot')
      if (dot) dot.classList.add('dot-pulsed')
    })
    return
  }

  // Retraso escalonado de cada tarjeta dentro de su columna
  const cardDelayMap = new Map()
  document.querySelectorAll('.habilidades .skill-column').forEach((col) => {
    col.querySelectorAll('.habilidad-card').forEach((card, idx) => {
      cardDelayMap.set(card, idx * 60)
    })
  })

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const card = entry.target
        card.classList.add('card-blur-in')

        setTimeout(() => {
          card.classList.add('stagger-visible', 'card-blur-visible')
          const dot = card.querySelector('.skill-dot')
          if (dot) {
            dot.classList.add('dot-pulse')
            dot.addEventListener('animationend', () => {
              dot.classList.remove('dot-pulse')
              dot.classList.add('dot-pulsed')
            }, { once: true })
          }
        }, cardDelayMap.get(card) ?? 0)

        obs.unobserve(card)
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  )

  cards.forEach((card) => observer.observe(card))
}

// ── INIT ───────────────────────────────────────────────────────
export function initSkillsFloat() {
  initSkillsHoverLink()
  initSkillsDotPulse()
}
