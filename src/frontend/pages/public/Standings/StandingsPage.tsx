/**
 * Página pública de classificação.
 *
 * Responsabilidades:
 * - Obter a temporada selecionada.
 * - Carregar a classificação (com atualização automática) e as partidas.
 * - Montar a página com a tabela e o carrossel de partidas.
 *
 * A apresentação de cada seção fica em ./components e o estilo em
 * src/styles/public/Standings. As consultas passam pelo publicService.
 */

import { useCallback } from 'react'

import type {
  PublicMatch,
} from '../../../../backend/modules/public/public.types'
import { publicService } from '../../../../services/public/publicService'

import { PageHeading } from '../shared/PublicStates'
import { usePublicContext } from '../shared/usePublicContext'
import { usePublicResource } from '../shared/usePublicResource'

import StandingsMatchCarousel from './components/StandingsMatchCarousel'
import StandingsTable from './components/StandingsTable'
import { useStandings } from './hooks/useStandings'

import '../../../../styles/public/Standings/StandingsPage.css'

export default function StandingsPage() {
  const { seasonId } = usePublicContext()

  const {
    rows,
    loading,
    error,
  } = useStandings(seasonId)

  const loadMatches = useCallback(
    () => publicService.listMatches(seasonId),
    [seasonId],
  )

  const {
    data: matches,
    loading: matchesLoading,
    error: matchesError,
  } = usePublicResource<PublicMatch[]>(
    seasonId,
    loadMatches,
  )

  return (
    <section className="standings-page">
      <PageHeading
        title="Classificação"
        description="Acompanhe o desempenho das equipes nesta temporada."
      />

      <StandingsTable
        rows={rows}
        loading={loading}
        error={error}
      />

      <StandingsMatchCarousel
        matches={matches ?? []}
        loading={matchesLoading}
        error={matchesError}
      />
    </section>
  )
}
