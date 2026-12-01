/**
 * Painel "Últimos resultados".
 *
 * Responsabilidades:
 * - Listar os jogos já disputados com escudos e placar.
 * - Destacar o vencedor de cada jogo.
 * - Mostrar uma mensagem quando ainda não houver resultados.
 */

import { ClipboardCheck } from 'lucide-react'

import type {
  PublicMatch,
} from '../../../../../backend/modules/public/public.types'

import { PublicEmpty } from '../../shared/PublicStates'

import OverviewPanelHeading from './OverviewPanelHeading'
import { formatMatchDate } from './overview.utils'

import '../../../../../styles/public/Overview/OverviewLatestResults.css'

interface OverviewLatestResultsProps {
  matches: PublicMatch[]
}

interface TeamProps {
  name: string
  crest: string | null
  winner: boolean
  side: 'home' | 'away'
}

/** Nome e escudo da equipe; sem escudo, mostra a inicial. */
function Team({ name, crest, winner, side }: TeamProps) {
  return (
    <div
      className={`overview-results__team overview-results__team--${side}${
        winner ? ' is-winner' : ''
      }`}
    >
      {crest ? (
        <img
          className="overview-results__crest"
          src={crest}
          alt=""
          loading="lazy"
        />
      ) : (
        <span
          className="overview-results__crest overview-results__crest--empty"
          aria-hidden="true"
        >
          {name.charAt(0).toUpperCase()}
        </span>
      )}

      <strong>{name}</strong>
    </div>
  )
}

export default function OverviewLatestResults({
  matches,
}: OverviewLatestResultsProps) {
  return (
    <section className="overview-panel">
      <OverviewPanelHeading
        title="Últimos resultados"
        description="Confira os jogos já disputados"
        icon={ClipboardCheck}
        linkTo="/portal/partidas"
        linkLabel="Ver todas"
      />

      {matches.length > 0 ? (
        <ul className="overview-results">
          {matches.map((match) => {
            const home = match.homeScore ?? 0
            const away = match.awayScore ?? 0

            return (
              <li key={match.id} className="overview-results__row">
                <Team
                  name={match.homeTeam}
                  crest={match.homeCrest}
                  winner={home > away}
                  side="home"
                />

                <div className="overview-results__score">
                  <strong>
                    {home}
                    <span aria-hidden="true">×</span>
                    {away}
                  </strong>

                  <small>{formatMatchDate(match.scheduledAt)}</small>
                </div>

                <Team
                  name={match.awayTeam}
                  crest={match.awayCrest}
                  winner={away > home}
                  side="away"
                />
              </li>
            )
          })}
        </ul>
      ) : (
        <PublicEmpty message="Nenhum resultado registrado. Os resultados aparecerão aqui depois que as partidas forem encerradas." />
      )}
    </section>
  )
}
