/**
 * Painel "Classificação do campeonato" (resumo).
 *
 * Responsabilidades:
 * - Mostrar a tabela com posição, equipe, pontos e desempenho.
 * - Mostrar uma mensagem enquanto não houver equipes.
 *
 * A tabela sempre cabe na largura da tela, sem rolagem horizontal.
 * No celular saem as colunas de gols pró e contra; em telas muito
 * estreitas saem também empates e derrotas. O saldo de gols continua.
 */

import { Table } from 'lucide-react'

import type {
  PublicOverview,
} from '../../../../../backend/modules/public/public.types'

import { PublicEmpty } from '../../shared/PublicStates'

import OverviewPanelHeading from './OverviewPanelHeading'
import { formatGoalDifference } from './overview.utils'

import '../../../../../styles/public/Overview/OverviewStandingsPreview.css'

interface OverviewStandingsPreviewProps {
  rows: PublicOverview['standings']
}

function balanceTone(value: number): string {
  if (value > 0) return 'positive'
  if (value < 0) return 'negative'
  return 'zero'
}

export default function OverviewStandingsPreview({
  rows,
}: OverviewStandingsPreviewProps) {
  return (
    <section className="overview-panel">
      <OverviewPanelHeading
        title="Classificação do campeonato"
        description="Desempenho geral das equipes"
        icon={Table}
        linkTo="/portal/classificacao"
        linkLabel="Tabela completa"
      />

      {rows.length === 0 ? (
        <PublicEmpty message="A classificação será exibida quando houver equipes inscritas." />
      ) : (
        <table className="overview-standings">
          <caption className="overview-visually-hidden">
            Classificação das equipes
          </caption>

          <thead>
            <tr>
              <th scope="col"><abbr title="Posição">⚽</abbr></th>

              <th
                scope="col"
                className="overview-standings__team-heading"
              >
                Equipe
              </th>

              <th scope="col"><abbr title="Pontos">PTS</abbr></th>
              <th scope="col"><abbr title="Jogos">PJ</abbr></th>
              <th scope="col"><abbr title="Vitórias">V</abbr></th>

              <th scope="col" className="overview-standings__minor">
                <abbr title="Empates">E</abbr>
              </th>

              <th scope="col" className="overview-standings__minor">
                <abbr title="Derrotas">D</abbr>
              </th>

              <th scope="col" className="overview-standings__extra">
                <abbr title="Gols pró (marcados)">GP</abbr>
              </th>

              <th scope="col" className="overview-standings__extra">
                <abbr title="Gols contra (sofridos)">GC</abbr>
              </th>

              <th scope="col"><abbr title="Saldo de gols">SG</abbr></th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr
                key={row.registrationId}
                className={
                row.position === 1
                ? 'overview-standings__row--leader'
                : row.position === 2
                ? 'overview-standings__row--runner-up'
                : undefined
}
              >
                <td>
                  <span
                    className={`overview-standings__badge${
                      row.position <= 3
                        ? ` overview-standings__badge--${row.position}`
                        : ''
                    }`}
                  >
                    {row.position}
                  </span>
                </td>

                <th
                  scope="row"
                  className="overview-standings__team"
                >
                  <div className="overview-standings__team-info">
                    {row.crestUrl ? (
                      <img
                        className="overview-standings__crest"
                        src={row.crestUrl}
                        alt=""
                        loading="lazy"
                      />
                    ) : (
                      <span
                        className="overview-standings__crest overview-standings__crest--empty"
                        aria-hidden="true"
                      >
                        {row.teamName.charAt(0).toUpperCase()}
                      </span>
                    )}

                    <strong title={row.teamName}>{row.teamName}</strong>
                  </div>
                </th>

                <td>
                  <strong className="overview-standings__points">
                    {row.points}
                  </strong>
                </td>

                <td>{row.played}</td>
                <td>{row.wins}</td>

                <td className="overview-standings__minor">
                  {row.draws}
                </td>

                <td className="overview-standings__minor">
                  {row.losses}
                </td>

                <td className="overview-standings__extra">
                  {row.goalsFor}
                </td>

                <td className="overview-standings__extra">
                  {row.goalsAgainst}
                </td>

                <td>
                  <span
                    className={`overview-standings__balance overview-standings__balance--${balanceTone(row.goalDifference)}`}
                  >
                    {formatGoalDifference(row.goalDifference)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
