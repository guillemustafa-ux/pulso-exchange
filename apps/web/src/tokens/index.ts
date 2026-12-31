/**
 * PULSO — Design tokens
 * Fuente única de verdad para color, spacing, radios, sombras, z-index,
 * tipografía y timing de animación. `tailwind.config.ts` extiende el theme
 * de Tailwind con estos mismos valores: no declarar hex/px sueltos en
 * componentes, siempre referenciar un token (directo o vía clase Tailwind).
 *
 * Identidad: la de la marca Pulso (repo pulso-web), en rojo y negro. Negro
 * tibio, papel hueso para el texto, rojo latido para la marca y las acciones.
 * Todo plano y con filo: sin degradés, sin glow y sin blur.
 *
 * El rojo es SOLO marca. En finanzas rojo se lee como pérdida, así que subas y
 * bajas usan otros dos colores de Pulso: verde con ▲ y mostaza con ▼. Nunca
 * pintar una variación, una vela ni un error con el rojo de marca.
 *
 * Los nombres `violet`, `purple`, `magenta` y `fuchsia` se conservan porque son
 * las clases que ya usa toda la app (`text-violet`, `bg-violet/10`...).
 *
 * Motivo de marca ("pulso"): todo indicador de estado vivo de la UI —
 * Spinner, dot de Badge "live", shimmer de Skeleton —
 * respira con el mismo ritmo (`motion.pulse`, curva `motion.easeOut`),
 * como un latido. Ver `src/components/icons/PulseIcon.tsx`.
 */

export const color = {
  bg: {
    /** Fondo base de la app (page background, negro tibio). */
    void: '#0F0D0B',
    /** Mismo negro: el fondo es plano. */
    deep: '#0F0D0B',
  },
  /**
   * Escala de elevación. Mismo marrón casi negro en las tres, solo sube la
   * luminosidad — evita fragmentar la UI en "zonas" de color distinto.
   */
  surface: {
    1: '#17120F',
    2: '#1F1815',
    3: '#2A201C',
    overlay: 'rgba(8, 6, 5, 0.78)',
  },
  border: {
    subtle: 'rgba(243, 236, 221, 0.1)',
    default: 'rgba(243, 236, 221, 0.2)',
    emphasis: 'rgba(255, 36, 18, 0.6)',
    focus: '#FF5B35',
  },
  text: {
    primary: '#F3ECDD',
    secondary: '#D1C7B8',
    tertiary: '#A3978A',
    muted: '#8A7D70',
    inverse: '#0F0D0B',
  },
  brand: {
    violet: '#FF2412',
    purple: '#FF2412',
    magenta: '#FF5B35',
    fuchsia: '#FF5B35',
  },
  /** Verde (▲) para lo que sube, mostaza (▼) para lo que baja y los avisos. */
  semantic: {
    positive: '#8BC061',
    negative: '#F2B705',
    neutral: '#A3978A',
    info: '#FF2412',
  },
} as const

/** Planos a propósito: se mantienen las claves para no tocar cada clase. */
export const gradient = {
  brand: 'linear-gradient(#FF2412, #FF2412)',
  brandVertical: 'linear-gradient(#FF2412, #FF2412)',
  brandRadial: 'none',
  page: 'none',
} as const

/** Escala de 4px. Coincide con la escala default de Tailwind a propósito. */
export const spacing = {
  0: '0px',
  px: '1px',
  0.5: '2px',
  1: '4px',
  1.5: '6px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
  24: '96px',
} as const

/** sm = inputs/badges, md = botones, lg = cards, xl = paneles/modales. */
export const radius = {
  none: '0px',
  sm: '3px',
  md: '5px',
  lg: '6px',
  xl: '8px',
  full: '9999px',
} as const

export const shadow = {
  card: 'none',
  raised: '6px 6px 0 rgba(0, 0, 0, 0.55)',
  glowViolet: 'none',
  glowMagenta: 'none',
  glowCyan: 'none',
  glowRed: 'none',
  focusRing: '0 0 0 2px #0F0D0B, 0 0 0 4px #FF5B35',
} as const

export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  overlay: 1200,
  modal: 1300,
  popover: 1400,
  toast: 1500,
  tooltip: 1600,
} as const

export const font = {
  display: '"Bricolage Grotesque", "Segoe UI", system-ui, sans-serif',
  text: '"IBM Plex Sans", "Segoe UI", system-ui, sans-serif',
  /** Cifras, botones y etiquetas. */
  mono: '"IBM Plex Mono", ui-monospace, Consolas, monospace',
  /** Escrito a mano: solo el lema de la portada. */
  hand: '"Caveat", "Segoe Print", cursive',
} as const

/** Timing de animación. `pulse` es el ritmo del motivo de marca (latido). */
export const motion = {
  fast: '120ms',
  base: '200ms',
  slow: '360ms',
  pulse: '1800ms',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const

export const tokens = { color, gradient, spacing, radius, shadow, zIndex, font, motion } as const

export type Tokens = typeof tokens

export default tokens
