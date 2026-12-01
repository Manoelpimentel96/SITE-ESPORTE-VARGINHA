/**
 * Carrossel de destaques da Visão geral.
 *
 * Responsabilidades:
 * - Alternar entre os banners a cada 6,5 segundos.
 * - Permitir escolher o banner pelos pontos e pausar/retomar pelo botão.
 * - Pausar sozinho quando o mouse está sobre o carrossel ou o foco está nele.
 * - Não avançar sozinho se o sistema pede movimento reduzido.
 * - Esconder dos leitores de tela e do teclado os banners que não estão à vista.
 *
 * Para incluir um banner, acrescente um item em "slides".
 */

import { useEffect, useState } from 'react'
import type { FocusEvent, ReactNode } from 'react'

import { Pause, Play } from 'lucide-react'

import ChampionshipBanner from './ChampionshipBanner'
import FinalMatchBanner from './FinalMatchBanner'

import '../../../../../styles/public/Overview/OverviewCarousel.css'

/** Tempo que cada banner fica à vista (milissegundos). */
const AUTOPLAY_INTERVAL = 6500

interface Slide {
  id: string
  /** Texto lido pelos leitores de tela no ponto de navegação. */
  label: string
  render: (position: string) => ReactNode
}

const slides: Slide[] = [
  {
    id: 'championship',
    label: 'Exibir informações do campeonato',
    render: (position) => <ChampionshipBanner position={position} />,
  },
  {
    id: 'final',
    label: 'Exibir banner da final',
    render: (position) => <FinalMatchBanner position={position} />,
  },
]

function formatPosition(index: number): string {
  const pad = (value: number) => String(value).padStart(2, '0')

  return `${pad(index + 1)} / ${pad(slides.length)}`
}

export default function OverviewCarousel() {
  const [activeSlide, setActiveSlide] = useState(0)

  // Pausa escolhida pelo usuário no botão.
  const [userPaused, setUserPaused] = useState(false)

  // Pausa automática enquanto o mouse ou o foco estão no carrossel.
  const [interacting, setInteracting] = useState(false)

  const paused = userPaused || interacting

  /**
   * Avança para o próximo banner depois do tempo combinado.
   * O contador reinicia a cada troca, inclusive quando o usuário
   * escolhe um banner pelos pontos.
   */
  useEffect(() => {
    if (paused || slides.length < 2) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reduceMotion) return

    const timeout = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, AUTOPLAY_INTERVAL)

    return () => window.clearTimeout(timeout)
  }, [activeSlide, paused])

  function handleBlur(event: FocusEvent<HTMLElement>) {
    // Só retoma quando o foco sai do carrossel por completo.
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setInteracting(false)
    }
  }

  return (
    <section
      className="overview-carousel"
      aria-roledescription="carrossel"
      aria-label="Destaques do campeonato"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={handleBlur}
    >
      <div
        className="overview-carousel-track"
        aria-live={paused ? 'polite' : 'off'}
      >
        {slides.map((slide, index) => {
          const isActive = activeSlide === index

          return (
            <div
              key={slide.id}
              className={`overview-carousel-slide ${
                isActive ? 'is-active' : ''
              }`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} de ${slides.length}`}
              aria-hidden={!isActive}
              inert={!isActive}
            >
              {slide.render(formatPosition(index))}
            </div>
          )
        })}
      </div>

      <div className="overview-carousel-controls">
        <button
          type="button"
          className="overview-carousel-toggle"
          onClick={() => setUserPaused((current) => !current)}
          aria-label={
            userPaused
              ? 'Retomar a troca automática dos banners'
              : 'Pausar a troca automática dos banners'
          }
        >
          {userPaused ? (
            <Play size={14} aria-hidden="true" />
          ) : (
            <Pause size={14} aria-hidden="true" />
          )}
        </button>

        <div className="overview-carousel-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className={`overview-carousel-dot ${
                activeSlide === index ? 'is-active' : ''
              }`}
              onClick={() => setActiveSlide(index)}
              aria-label={slide.label}
              aria-current={activeSlide === index ? 'true' : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
