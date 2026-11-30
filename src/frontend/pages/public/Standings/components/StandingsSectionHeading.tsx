/**
 * Título de seção da página de classificação.
 *
 * Responsabilidades:
 * - Mostrar um ícone, o título e a descrição da seção.
 * - Mostrar, opcionalmente, um destaque à direita (ex.: contador ou aviso).
 */

import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface StandingsSectionHeadingProps {
  title: string
  description: string
  icon: LucideIcon
  aside?: ReactNode
}

export default function StandingsSectionHeading({
  title,
  description,
  icon: Icon,
  aside,
}: StandingsSectionHeadingProps) {
  return (
    <header className="standings-section-heading">
      <span
        className="standings-section-heading__icon"
        aria-hidden="true"
      >
        <Icon size={20} />
      </span>

      <div className="standings-section-heading__text">
        <h2>{title}</h2>

        <p>{description}</p>
      </div>

      {aside && (
        <div className="standings-section-heading__aside">
          {aside}
        </div>
      )}
    </header>
  )
}
