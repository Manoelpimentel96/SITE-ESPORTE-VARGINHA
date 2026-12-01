/**
 * Resumo da temporada.
 *
 * Responsabilidades:
 * - Exibir os quatro números principais, cada um com ícone e legenda.
 *
 * Os dados são recebidos da página principal.
 */

import {
  CalendarDays,
  CircleCheck,
  Clock,
  Shield,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import type {
  PublicOverview,
} from '../../../../../backend/modules/public/public.types'

import '../../../../../styles/public/Overview/OverviewSummary.css'

interface OverviewSummaryProps {
  overview: PublicOverview
}

interface SummaryCard {
  label: string
  value: number
  hint: string
  icon: LucideIcon
  tone: 'teams' | 'matches' | 'finished' | 'upcoming'
}

export default function OverviewSummary({
  overview,
}: OverviewSummaryProps) {
  const cards: SummaryCard[] = [
    {
      label: 'Equipes inscritas',
      value: overview.teamsCount,
      hint: 'Clubes participantes',
      icon: Shield,
      tone: 'teams',
    },
    {
      label: 'Partidas cadastradas',
      value: overview.matchesCount,
      hint: 'Calendário da competição',
      icon: CalendarDays,
      tone: 'matches',
    },
    {
      label: 'Jogos finalizados',
      value: overview.finishedCount,
      hint: 'Resultados registrados',
      icon: CircleCheck,
      tone: 'finished',
    },
    {
      label: 'A realizar',
      value: overview.upcomingCount,
      hint: 'Próximos confrontos',
      icon: Clock,
      tone: 'upcoming',
    },
  ]

  return (
    <section
      className="overview-summary"
      aria-label="Resumo da temporada"
    >
      {cards.map((card) => {
        const Icon = card.icon

        return (
          <article
            key={card.label}
            className={`overview-summary__card overview-summary__card--${card.tone}`}
          >
            <span
              className="overview-summary__icon"
              aria-hidden="true"
            >
              <Icon size={20} />
            </span>

            <strong className="overview-summary__value">
              {card.value}
            </strong>

            <div className="overview-summary__text">
              <span>{card.label}</span>

              <small>{card.hint}</small>
            </div>
          </article>
        )
      })}
    </section>
  )
}
