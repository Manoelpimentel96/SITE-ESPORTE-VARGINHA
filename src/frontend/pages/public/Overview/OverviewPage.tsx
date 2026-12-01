/**
 * Página pública "Visão geral".
 *
 * Responsabilidades:
 * - Carregar o resumo da temporada pelo publicService.
 * - Exibir os estados de carregamento, erro e vazio.
 * - Montar a página: banners, números, resultados, próximas partidas e classificação.
 *
 * A apresentação de cada parte fica em ./components e o estilo em
 * src/styles/public/Overview.
 */

import { useCallback } from 'react'

import type {
  PublicOverview,
} from '../../../../backend/modules/public/public.types'
import { publicService } from '../../../../services/public/publicService'

import {
  PageHeading,
  PublicEmpty,
  PublicError,
  PublicLoading,
} from '../shared/PublicStates'
import { usePublicContext } from '../shared/usePublicContext'
import { usePublicResource } from '../shared/usePublicResource'

import OverviewCarousel from './components/OverviewCarousel'
import OverviewLatestResults from './components/OverviewLatestResults'
import OverviewStandingsPreview from './components/OverviewStandingsPreview'
import OverviewSummary from './components/OverviewSummary'
import OverviewUpcomingMatches from './components/OverviewUpcomingMatches'

import '../../../../styles/public/Overview/Overview.css'

export default function OverviewPage() {
  const { seasonId } = usePublicContext()

  const loadOverview = useCallback(
    () => publicService.getOverview(seasonId),
    [seasonId],
  )

  const { data, loading, error } =
    usePublicResource<PublicOverview>(seasonId, loadOverview)

  if (loading) return <PublicLoading />
  if (error) return <PublicError message={error} />

  if (!data) {
    return <PublicEmpty message="Não há informações disponíveis." />
  }

  return (
    <div className="overview-page">
      <OverviewCarousel />

      <PageHeading
        title="Visão geral"
        description="Acompanhe os números e os últimos acontecimentos do campeonato."
      />

      <OverviewSummary overview={data} />

      <div className="overview-content-grid">
        <OverviewLatestResults matches={data.latestResults} />

        <OverviewUpcomingMatches matches={data.upcomingMatches} />
      </div>

      <OverviewStandingsPreview rows={data.standings} />
    </div>
  )
}
