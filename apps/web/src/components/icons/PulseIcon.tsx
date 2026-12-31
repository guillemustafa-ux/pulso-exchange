import type { JSX } from 'react'
import { cn } from '../../lib/cn'

export interface PulseIconProps {
  className?: string
  /**
   * `beat`  — línea de latido activa, laten al ritmo de marca (usada en el
   *           isotipo del header y como acento decorativo).
   * `flat`  — línea plana con un único blip, sin animación: "sin señal".
   *           Usada en estados vacíos (Table) y estados de error.
   */
  variant?: 'beat' | 'flat'
  'aria-hidden'?: boolean
}

/** El latido dibujado a mano de la web de Pulso (`pulso-web`), tal cual. */
const LATIDO_PATH =
  'M0 28 L26 28 C30 28 31 24.5 34 24.5 C37 24.5 38 28 42 28 L51 28 L56 33 L62 6 L68 45 L73 23 L78 28 C85 28 87 20.5 92 20.5 C97 20.5 99 28 105 28 L150 28'

/**
 * Isotipo de marca de PULSO: una traza de electrocardiograma.
 * Es el motivo que conecta el nombre del producto ("laten con el mercado")
 * con la UI: mismo trazo en el logo, el Spinner, y el flatline de "sin datos".
 */
export function PulseIcon({ className, variant = 'beat', ...rest }: PulseIconProps): JSX.Element {
  const isBeat = variant === 'beat'

  return (
    <svg
      viewBox={isBeat ? '0 0 150 50' : '0 0 48 24'}
      fill="none"
      className={cn(isBeat && 'animate-pulso-beat', className)}
      aria-hidden={rest['aria-hidden'] ?? true}
    >
      {isBeat ? (
        <path
          d={LATIDO_PATH}
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M1 12H18L21 9L24 15L27 12H47"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.55"
        />
      )}
    </svg>
  )
}
