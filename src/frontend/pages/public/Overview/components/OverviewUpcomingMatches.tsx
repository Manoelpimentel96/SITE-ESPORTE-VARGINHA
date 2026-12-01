/**
 * Painel "Próximas partidas".
 *
 * Responsabilidades:
 * - Listar os próximos jogos com selo de data, confronto, horário e rodada.
 * - Mostrar uma mensagem quando não houver partidas futuras.
 */

import { CalendarClock } from 'lucide-react'

import type {
  PublicMatch,
} from '../../../../../backend/modules/public/public.types'

import { PublicEmpty } from '../../shared/PublicStates'

import OverviewPanelHeading from './OverviewPanelHeading'
import {
  formatMatchTime,
  getDayAndMonth,
  getMatchStage,
} from './overview.utils'

import '../../../../../styles/public/Overview/OverviewUpcomingMatches.css'

interface OverviewUpcomingMatchesProps {
  matches: PublicMatch[]
}

export default function OverviewUpcomingMatches({
  matches,
}: OverviewUpcomingMatchesProps) {
  return (
    <section className="overview-panel">
      <OverviewPanelHeading
        title="Próximas partidas"
        description="Prepare-se para os próximos jogos"
        icon={CalendarClock}
        linkTo="/portal/partidas"
        linkLabel="Calendário"
      />

      {matches.length > 0 ? (
        <ul className="overview-upcoming">
          {matches.map((match) => {
            const date = getDayAndMonth(match.scheduledAt)

            return (
              <li key={match.id} className="overview-upcoming__row">
                <time
                  className="overview-upcoming__date"
                  dateTime={match.scheduledAt ?? undefined}
                >
                  {date ? (
                    <>
                      <strong>{date.day}</strong>

                      <span>{date.month}</span>
                    </>
                  ) : (
                    <span>A definir</span>
                  )}
                </time>

                <div className="overview-upcoming__body">
                  <strong>
                    {match.homeTeam} × {match.awayTeam}
                  </strong>

                  <small>
                    {formatMatchTime(match.scheduledAt)}
                    {' · '}
                    {getMatchStage(match)}
                  </small>
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <PublicEmpty message="Não há próximas partidas cadastradas." />
      )}
    </section>
  )
}
