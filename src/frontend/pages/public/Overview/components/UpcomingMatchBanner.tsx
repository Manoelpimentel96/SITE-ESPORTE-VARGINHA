/**
 * Banner do próximo jogo.
 *
 * Responsabilidades:
 * - Mostrar o confronto, a data, o horário e a rodada do próximo jogo.
 * - Mostrar um aviso quando não houver partida futura com data definida.
 *
 * Não está no carrossel atual; pode ser usado como um terceiro slide.
 * "position" (ex.: 03 / 03) é informado pelo carrossel.
 */

import { Link } from 'react-router-dom'

import type {
  PublicMatch,
} from '../../../../../backend/modules/public/public.types'

import {
  formatMatchDate,
  formatMatchTime,
  getMatchStage,
} from './overview.utils'

import '../../../../../styles/public/Overview/OverviewBanners.css'

interface UpcomingMatchBannerProps {
  match: PublicMatch | null
  position?: string
}

export default function UpcomingMatchBanner({
  match,
  position,
}: UpcomingMatchBannerProps) {
  return (
    <section className="overview-banner overview-banner-upcoming">
      <div className="overview-banner-content">
        <span className="overview-banner-eyebrow">
          PRÓXIMO CONFRONTO
        </span>

        <h2>O próximo jogo está chegando</h2>

        {match ? (
          <>
            <div className="overview-match-teams">
              <strong>{match.homeTeam}</strong>
              <span>VS</span>
              <strong>{match.awayTeam}</strong>
            </div>

            <div className="overview-match-info">
              <span>{formatMatchDate(match.scheduledAt)}</span>

              <span>{formatMatchTime(match.scheduledAt)}</span>

              <span>{getMatchStage(match)}</span>
            </div>
          </>
        ) : (
          <p>
            Não há partidas futuras com data definida no calendário
            neste momento. Acompanhe as atualizações da competição.
          </p>
        )}

        <Link
          to="/portal/partidas"
          className="overview-banner-link"
        >
          Consultar calendário
        </Link>
      </div>

      {position && (
        <span
          className="overview-banner-index"
          aria-hidden="true"
        >
          {position}
        </span>
      )}
    </section>
  )
}
