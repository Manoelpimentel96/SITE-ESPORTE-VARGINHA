/**
 * Título de um painel da Visão geral.
 *
 * Responsabilidades:
 * - Mostrar ícone, título e descrição do painel.
 * - Mostrar o link para a página completa (ex.: "Ver todas").
 */

import { Link } from 'react-router-dom'

import { ArrowRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface OverviewPanelHeadingProps {
  title: string
  description: string
  icon: LucideIcon
  linkTo: string
  linkLabel: string
}

export default function OverviewPanelHeading({
  title,
  description,
  icon: Icon,
  linkTo,
  linkLabel,
}: OverviewPanelHeadingProps) {
  return (
    <header className="overview-panel-heading">
      <span
        className="overview-panel-heading__icon"
        aria-hidden="true"
      >
        <Icon size={20} />
      </span>

      <div className="overview-panel-heading__text">
        <h2>{title}</h2>

        <p>{description}</p>
      </div>

      <Link to={linkTo} className="overview-panel-heading__link">
        {linkLabel}

        <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </header>
  )
}
