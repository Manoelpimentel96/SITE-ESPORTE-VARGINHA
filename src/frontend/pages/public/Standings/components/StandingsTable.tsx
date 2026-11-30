/**
 * Seção da tabela de classificação.
 *
 * Responsabilidades:
 * - Exibir a tabela com posição, equipe, pontos e desempenho.
 * - Mostrar os estados de carregamento, erro e vazio.
 * - Explicar as siglas das colunas.
 *
 * A tabela cabe na largura da tela, sem rolagem horizontal.
 * No celular, as colunas de gols marcados e sofridos saem; o saldo continua.
 * Os dados são recebidos da página principal.
 */

import { Trophy } from 'lucide-react'

import type {
  PublicStanding,
} from '../../../../../backend/modules/public/public.types'

import {
  PublicEmpty,
  PublicError,
  PublicLoading,
} from '../../shared/PublicStates'

import StandingsSectionHeading from './StandingsSectionHeading'
import { formatGoalDifference } from './standings.utils'

import '../../../../../styles/public/Standings/StandingsTable.css'

interface StandingsTableProps {
  rows: PublicStanding[]
  loading: boolean
  error: string
}

function balanceTone(value: number): string {
  if (value > 0) return 'positive'
  if (value < 0) return 'negative'
  return 'zero'
}

export default function StandingsTable({
  rows,
  loading,
  error,
}: StandingsTableProps) {
  return (
    <section className="standings-panel standings-table-section">
      <StandingsSectionHeading
        title="Tabela de classificação"
        description="Pontos, jogos e saldo de gols de cada equipe."
        icon={Trophy}
        aside={
          <span className="standings-live">
            <i aria-hidden="true" />
            Atualiza automaticamente
          </span>
        }
      />

      {rows.length > 0 ? (
        <>
          <table className="standings-table">
            <caption className="standings-visually-hidden">
              Classificação das equipes
            </caption>

            <thead>
              <tr>
                <th
                  scope="col"
                  className="standings-table__position"
                >
                  <abbr title="Posição">⚽</abbr>
                </th>

                <th
                  scope="col"
                  className="standings-table__team-heading"
                >
                  Equipe
                </th>

                <th
                  scope="col"
                  className="standings-table__points-heading"
                >
                  <abbr title="Pontos">PTS</abbr>
                </th>

                <th scope="col">
                  <abbr title="Jogos">PJ</abbr>
                </th>

                <th scope="col">
                  <abbr title="Vitórias">V</abbr>
                </th>

                <th
                  scope="col"
                  className="standings-table__minor"
                >
                  <abbr title="Empates">E</abbr>
                </th>

                <th
                  scope="col"
                  className="standings-table__minor"
                >
                  <abbr title="Derrotas">D</abbr>
                </th>

                <th
                  scope="col"
                  className="standings-table__extra"
                >
                  <abbr title="Gols pró (marcados)">GP</abbr>
                </th>

                <th
                  scope="col"
                  className="standings-table__extra"
                >
                  <abbr title="Gols contra (sofridos)">GC</abbr>
                </th>

                <th scope="col">
                  <abbr title="Saldo de gols">SG</abbr>
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((team) => (
                <tr
                  key={team.registrationId}
                  className={[
                    team.position <= 2 ? 'standings-table__row--qualified' : '',
                    team.position === 1 ? 'standings-table__row--leader' : '',
                  ].filter(Boolean).join(' ') || undefined}
                >
                  <td>
                    <span
                      className={`standings-table__badge${
                        team.position <= 2
                          ? ` standings-table__badge--${team.position}`
                          : ''
                      }`}
                    >
                      {team.position}
                    </span>
                  </td>

                  <th
                    scope="row"
                    className="standings-table__team"
                  >
                    <div className="standings-table__team-info">
                      {team.crestUrl ? (
                        <img
                          src={team.crestUrl}
                          alt=""
                          className="standings-table__crest"
                          loading="lazy"
                        />
                      ) : (
                        <span
                          className="standings-table__crest standings-table__crest--empty"
                          aria-hidden="true"
                        >
                          {team.teamName.charAt(0).toUpperCase()}
                        </span>
                      )}

                      <strong title={team.teamName}>
                        {team.teamName}
                      </strong>
                    </div>
                  </th>

                  <td>
                    <strong className="standings-table__points">
                      {team.points}
                    </strong>
                  </td>

                  <td>{team.played}</td>
                  <td>{team.wins}</td>
                  <td className="standings-table__minor">
                    {team.draws}
                  </td>

                  <td className="standings-table__minor">
                    {team.losses}
                  </td>

                  <td className="standings-table__extra">
                    {team.goalsFor}
                  </td>

                  <td className="standings-table__extra">
                    {team.goalsAgainst}
                  </td>

                  <td>
                    <span
                      className={`standings-table__balance standings-table__balance--${balanceTone(team.goalDifference)}`}
                    >
                      {formatGoalDifference(team.goalDifference)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="standings-table__legend">
            <span className="standings-table__legend-qualified">
              <i aria-hidden="true" /> As 2 primeiras equipes se classificam para a final
            </span>
            <span><b>PTS</b> pontos</span>
            <span><b>PJ</b> jogos</span>
            <span><b>V</b> vitórias</span>
            <span className="standings-table__legend-minor">
              <b>E</b> empates
            </span>
            <span className="standings-table__legend-minor">
              <b>D</b> derrotas
            </span>
            <span className="standings-table__legend-extra">
              <b>GP</b> gols pró
            </span>
            <span className="standings-table__legend-extra">
              <b>GC</b> gols contra
            </span>
            <span><b>SG</b> saldo de gols</span>
          </p>
        </>
      ) : loading ? (
        <PublicLoading />
      ) : error ? (
        <PublicError message={error} />
      ) : (
        <PublicEmpty message="A classificação ainda não possui equipes ou resultados disponíveis." />
      )}
    </section>
  )
}
