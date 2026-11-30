/**
 * Seção de partidas com carrossel infinito.
 *
 * Responsabilidades:
 * - Ordenar as partidas por fase, grupo e rodada.
 * - Mostrá-las em uma faixa que anda sozinha, em laço contínuo.
 * - Pausar quando o usuário passa o mouse, foca ou toca na faixa.
 * - Com poucas partidas, ou com "reduzir movimento" ativo no sistema,
 *   mostrar uma faixa estática que rola na horizontal.
 *
 * Como o laço funciona: a faixa tem duas metades idênticas e anda metade da sua
 * largura. Ao terminar, volta ao início sem salto, porque as metades são iguais.
 * Cada metade repete as partidas até ter ao menos 10 cartões, para nunca
 * ficar mais curta que a tela. As cópias ficam ocultas para leitores de tela.
 *
 * Esta seção é a única da página com rolagem horizontal.
 */

import { useMemo } from 'react'
import type { CSSProperties } from 'react'

import { CalendarDays } from 'lucide-react'

import type {
  PublicMatch,
} from '../../../../../backend/modules/public/public.types'

import {
  PublicEmpty,
  PublicError,
  PublicLoading,
} from '../../shared/PublicStates'

import StandingsMatchCard from './StandingsMatchCard'
import StandingsSectionHeading from './StandingsSectionHeading'
import {
  MIN_CARDS_PER_GROUP,
  MIN_MATCHES_TO_ANIMATE,
  compareHierarchy,
} from './standings.utils'

import '../../../../../styles/public/Standings/StandingsMatchCarousel.css'

interface StandingsMatchCarouselProps {
  matches: PublicMatch[]
  loading: boolean
  error: string
}

interface CarouselItem {
  match: PublicMatch
  /** Cópia usada só para preencher a faixa (oculta para leitores de tela). */
  isClone: boolean
}

export default function StandingsMatchCarousel({
  matches,
  loading,
  error,
}: StandingsMatchCarouselProps) {
  const orderedMatches = useMemo(
    () => [...matches].sort(compareHierarchy),
    [matches],
  )

  const animated = orderedMatches.length >= MIN_MATCHES_TO_ANIMATE

  // Quantas vezes a lista se repete para a metade da faixa ter cartões suficientes.
  const repeats = animated
    ? Math.ceil(MIN_CARDS_PER_GROUP / orderedMatches.length)
    : 1

  const items = useMemo<CarouselItem[]>(
    () =>
      Array.from({ length: repeats }, (_, round) =>
        orderedMatches.map((match) => ({
          match,
          isClone: round > 0,
        })),
      ).flat(),
    [orderedMatches, repeats],
  )

  const heading = (
    <StandingsSectionHeading
      title="Partidas da temporada"
      description="Confrontos organizados por fase, grupo e rodada."
      icon={CalendarDays}
      aside={
        orderedMatches.length > 0 ? (
          <span className="standings-match-carousel__count">
            {orderedMatches.length}{' '}
            {orderedMatches.length === 1 ? 'partida' : 'partidas'}
          </span>
        ) : undefined
      }
    />
  )

  if (loading) {
    return (
      <section className="standings-panel standings-match-carousel">
        {heading}

        <PublicLoading />
      </section>
    )
  }

  if (error) {
    return (
      <section className="standings-panel standings-match-carousel">
        {heading}

        <PublicError message={error} />
      </section>
    )
  }

  if (orderedMatches.length === 0) {
    return (
      <section className="standings-panel standings-match-carousel">
        {heading}

        <PublicEmpty message="Nenhuma partida cadastrada nesta temporada." />
      </section>
    )
  }

  const renderItems = (hidden: boolean) =>
    items.map(({ match, isClone }, index) => (
      <li
        key={`${match.id}-${index}`}
        className={`standings-match-carousel__item${
          isClone || hidden
            ? ' standings-match-carousel__item--clone'
            : ''
        }`}
        aria-hidden={isClone || hidden ? true : undefined}
      >
        <StandingsMatchCard match={match} />
      </li>
    ))

  return (
    <section className="standings-panel standings-match-carousel">
      {heading}

      <div
        className={`standings-match-carousel__viewport${
          animated
            ? ' standings-match-carousel__viewport--animated'
            : ''
        }`}
        role="region"
        aria-label="Partidas da temporada"
        tabIndex={0}
      >
        <div
          className={`standings-match-carousel__track${
            animated
              ? ' standings-match-carousel__track--animated'
              : ''
          }`}
          style={
            {
              '--carousel-cards': items.length,
            } as CSSProperties
          }
        >
          <ul className="standings-match-carousel__group">
            {renderItems(false)}
          </ul>

          {animated && (
            <ul
              className="standings-match-carousel__group standings-match-carousel__group--clone"
              aria-hidden="true"
            >
              {renderItems(true)}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
