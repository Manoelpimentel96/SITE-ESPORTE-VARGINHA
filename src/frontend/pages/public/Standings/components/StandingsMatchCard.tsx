/**
 * Cartão de uma partida, no formato de placar.
 *
 * Responsabilidades:
 * - Mostrar o status (com indicador pulsante quando a partida está ao vivo).
 * - Mostrar fase, grupo e rodada.
 * - Mostrar os dois times com escudo e o placar (ou "VS" antes do jogo).
 * - Mostrar data, horário e local.
 */

import { CalendarDays, MapPin } from 'lucide-react'

import type {
  PublicMatch,
} from '../../../../../backend/modules/public/public.types'

import {
  formatMatchDate,
  getMatchStatusLabel,
} from './standings.utils'

import '../../../../../styles/public/Standings/StandingsMatchCard.css'

interface StandingsMatchCardProps {
  match: PublicMatch
}

interface TeamBadgeProps {
  name: string
  crest: string | null
}

/** Escudo da equipe e nome; sem escudo, mostra a inicial. */
function TeamBadge({ name, crest }: TeamBadgeProps) {
  return (
    <div className="standings-match-card__team">
      {crest ? (
        <img
          className="standings-match-card__crest"
          src={crest}
          alt={`Escudo do ${name}`}
          loading="lazy"
        />
      ) : (
        <span
          className="standings-match-card__crest standings-match-card__crest--empty"
          aria-hidden="true"
        >
          {name.charAt(0).toUpperCase()}
        </span>
      )}

      <strong>{name}</strong>
    </div>
  )
}

export default function StandingsMatchCard({
  match,
}: StandingsMatchCardProps) {
  const hasScore =
    match.status === 'live' ||
    match.status === 'finished'

  const hierarchy =
    [match.phase, match.group, match.round]
      .filter((value): value is string => Boolean(value))
      .join(' · ') || 'Competição'

  const place =
    [match.venue, match.city]
      .filter((value): value is string => Boolean(value?.trim()))
      .join(' · ') || 'Local a definir'

  return (
    <article
      className={`standings-match-card standings-match-card--${match.status}`}
    >
      <div className="standings-match-card__header">
        <span className="standings-match-card__status">
          {match.status === 'live' && (
            <span
              className="standings-match-card__live-indicator"
              aria-hidden="true"
            />
          )}

          {getMatchStatusLabel(match.status)}
        </span>

        <span
          className="standings-match-card__hierarchy"
          title={hierarchy}
        >
          {hierarchy}
        </span>
      </div>

      <div className="standings-match-card__teams">
        <TeamBadge name={match.homeTeam} crest={match.homeCrest} />

        <div className="standings-match-card__score">
          {hasScore ? (
            <strong className="standings-match-card__scoreboard">
              <span>{match.homeScore ?? 0}</span>

              <i aria-hidden="true">×</i>

              <span>{match.awayScore ?? 0}</span>
            </strong>
          ) : (
            <strong className="standings-match-card__versus">
              VS
            </strong>
          )}
        </div>

        <TeamBadge name={match.awayTeam} crest={match.awayCrest} />
      </div>

      <div className="standings-match-card__footer">
        <span>
          <CalendarDays size={14} aria-hidden="true" />

          {formatMatchDate(match.scheduledAt)}
        </span>

        <span title={place}>
          <MapPin size={14} aria-hidden="true" />

          {place}
        </span>
      </div>
    </article>
  )
}
