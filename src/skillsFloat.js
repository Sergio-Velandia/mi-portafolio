// ============================================================
// skillsFloat.js — Lógica exclusiva de la sección Habilidades
// ============================================================
// Cambios v3:
//  - Bug de drift corregido: el parallax ahora se calcula POR
//    ICONO, no por contenedor. Se captura baseY (offsetTop del
//    icono relativo a la sección) UNA sola vez al montar. En cada
//    frame: posY = baseY + (scrollRelativo * velocidad). Se aplica
//    con translate3d reescribiendo el valor COMPLETO cada vez —
//    nunca sumando sobre el transform anterior.
//  - Tooltip por icono flotante: se crea un <div class="fi-tooltip">
//    por icono, posicionado con CSS (position:absolute en el wrapper),
//    se muestra/oculta vía clase .fi-tooltip--show en mouseenter/leave
//    del WRAPPER del icono (no del svg, que tiene pointer-events:none).
//  - Tamaños de iconos variados: 42–56px definidos en FLOAT_SIZES.
// ============================================================

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Velocidades de parallax por icono dentro de cada columna (índice 0..3)
// Cada columna tiene su propia velocidad base, y cada icono dentro
// de la columna comparte la velocidad de esa columna.
const COLUMN_SPEEDS = [0.05, 0.08, 0.11, 0.14]

// Tamaños variados por posición (índice 0..3) para dar profundidad
export const FLOAT_SIZES = [56, 46, 52, 42]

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
  git:         '#f1502f',
}

// Nombres de display para el tooltip
const TECH_NAMES = {
  typescript:  'TypeScript',
  javascript:  'JavaScript',
  react:       'React',
  tailwind:    'Tailwind CSS',
  nodejs:      'Node.js',
  dotnet:      'C# y .NET',
  firebase:    'Firebase',
  postgresql:  'PostgreSQL',
  mysql:       'MySQL',
  sqlserver:   'SQL Server',
  mongodb:     'MongoDB',
  n8n:         'n8n',
  agentesia:   'Agentes IA y MCP',
  apisrest:    'APIs REST',
  postman:     'Postman',
  googlecloud: 'Google Cloud',
  powerbi:     'Power BI',
  jira:        'Jira',
  docker:      'Docker',
  vitest:      'Vitest',
  git:         'Git y GitHub',
}

// ── 1. PARALLAX POR ICONO ────────────────────────────────────
// Cada icono queda donde lo pone su CSS (top/left en % de SU columna) y el
// parallax solo le suma un desplazamiento vertical. Antes se calculaba la
// posición respecto a la sección y se aplicaba dentro de la columna: los
// iconos salían de su columna (ocultos) y alguno caía en el hueco bajo la
// lista, como el de JavaScript bajo «Frontend».
// El desplazamiento es 0 con la sección centrada en pantalla y se reescribe
// completo en cada frame (nunca se acumula).
const PARALLAX_FACTOR = 0.5

export function initSkillsParallax() {
  if (reduced()) return

  const section = document.querySelector('.habilidades')
  if (!section) return

  // Recopilar todos los iconos flotantes con su velocidad de columna
  const iconEntries = []
  section.querySelectorAll('.habilidades-bg-column').forEach((bgCol, colIdx) => {
    const speed = (COLUMN_SPEEDS[colIdx] ?? 0.05) * PARALLAX_FACTOR
    bgCol.querySelectorAll('.skills-float-icon').forEach((el) => iconEntries.push({ el, speed }))
  })

  if (!iconEntries.length) return

  let ticking = false
  let raf = null

  const update = () => {
    ticking = false
    const rect = section.getBoundingClientRect()
    // Fuera de pantalla no se calcula nada
    if (rect.bottom < 0 || rect.top > window.innerHeight) return
    const offset = rect.top + rect.height / 2 - window.innerHeight / 2
    iconEntries.forEach(({ el, speed }) => {
      el.style.transform = `translate3d(0, ${-offset * speed}px, 0)`
    })
  }

  update()

  const onScroll = () => {
    if (ticking) return
    ticking = true
    raf = requestAnimationFrame(update)
  }

  window.addEventListener('scroll', onScroll, { passive: true })

  return () => {
    window.removeEventListener('scroll', onScroll)
    if (raf) cancelAnimationFrame(raf)
  }
}

// ── 2. HOVER CARD → ICONO FLOTANTE + TOOLTIP ─────────────────
// Para el tooltip: cada wrapper .skills-float-icon ya tiene
// position:relative. El tooltip es un hijo absoluto creado por JS
// con pointer-events:none para no robar eventos a las cards.
export function initSkillsHoverLink() {
  // Crear tooltips en cada icono flotante
  const floatIcons = document.querySelectorAll('.skills-float-icon[data-tech]')
  floatIcons.forEach((icon) => {
    const tech = icon.dataset.tech
    const brandColor = TECH_COLORS[tech] ?? '#fff'
    const name = TECH_NAMES[tech] ?? tech

    // Crear el elemento tooltip
    const tip = document.createElement('div')
    tip.className = 'fi-tooltip'
    tip.textContent = name
    tip.style.setProperty('--tip-color', brandColor)
    tip.setAttribute('aria-hidden', 'true')
    icon.appendChild(tip)

    // El wrapper del icono puede recibir pointer-events (no tiene none)
    // para detectar hover. El SVG interno sí tiene pointer-events:none.
    icon.style.pointerEvents = 'auto'

    icon.addEventListener('mouseenter', () => {
      icon.style.setProperty('--tech-color', brandColor)
      icon.classList.add('is-active')
      tip.classList.add('fi-tooltip--show')
    })
    icon.addEventListener('mouseleave', () => {
      icon.classList.remove('is-active')
      tip.classList.remove('fi-tooltip--show')
    })
  })

  // Vínculo card → icono flotante
  const cards = document.querySelectorAll('.habilidad-card[data-tech]')
  cards.forEach((card) => {
    const tech = card.dataset.tech
    const floatIcon = document.querySelector(`.skills-float-icon[data-tech="${tech}"]`)
    const brandColor = TECH_COLORS[tech] ?? 'var(--text-secondary)'

    card.addEventListener('mouseenter', () => {
      if (floatIcon) {
        floatIcon.style.setProperty('--tech-color', brandColor)
        floatIcon.classList.add('is-active')
        // Sin tooltip aquí: la tarjeta ya dice el nombre, y la columna de fondo
        // (overflow: hidden) lo cortaba cuando el ícono está cerca del borde.
      }
      card.style.setProperty('--tech-color', brandColor)
      card.classList.add('habilidad-card--active')
    })

    card.addEventListener('mouseleave', () => {
      if (floatIcon) {
        floatIcon.classList.remove('is-active')
      }
      card.classList.remove('habilidad-card--active')
    })
  })
}

// ── 3. REVEAL DE CARDS + PULSO DEL DOT ───────────────────────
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

  // Calculate index for each card within its column for stagger
  const columns = document.querySelectorAll('.habilidades .skill-column')
  const cardDelayMap = new Map()
  columns.forEach((col) => {
    col.querySelectorAll('.habilidad-card').forEach((card, idx) => {
      cardDelayMap.set(card, idx * 60) // 60ms delay between cards in same column
    })
  })

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const card = entry.target

        const delay = cardDelayMap.get(card) ?? 0
        card.classList.add('card-blur-in')

        setTimeout(() => {
          // Manually add stagger-visible since animation.js misses it
          card.classList.add('stagger-visible', 'card-blur-visible')

          const dot = card.querySelector('.skill-dot')
          if (dot) {
            dot.classList.add('dot-pulse')
            dot.addEventListener('animationend', () => {
              dot.classList.remove('dot-pulse')
              dot.classList.add('dot-pulsed')
            }, { once: true })
          }
        }, delay)

        obs.unobserve(card)
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  )

  cards.forEach((card) => observer.observe(card))
}

// ── INIT ALL SKILLS ────────────────────────────────────────────
export function initSkillsFloat() {
  // El parallax debe inicializarse DESPUÉS de que el DOM esté pintado
  // para que getBoundingClientRect devuelva valores reales.
  // Usamos requestAnimationFrame para garantizarlo.
  let cleanupFn = null
  requestAnimationFrame(() => {
    cleanupFn = initSkillsParallax()
  })

  initSkillsHoverLink()
  initSkillsDotPulse()

  return () => {
    if (typeof cleanupFn === 'function') cleanupFn()
  }
}
