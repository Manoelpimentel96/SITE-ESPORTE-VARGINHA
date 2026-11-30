import { useEffect, useState } from 'react'

import ChampionshipBanner from './ChampionshipBanner'
import FinalMatchBanner from './FinalMatchBanner'

import "../../../../../styles/public/Overview/OverviewCarousel.css"

export default function OverviewCarousel() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current === 0 ? 1 : 0))
    }, 6500)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section
      className="overview-carousel"
      aria-label="Destaques do campeonato"
    >
      <div className="overview-carousel-track">
        <div
          className={`overview-carousel-slide ${
            activeSlide === 0 ? 'is-active' : ''
          }`}
          aria-hidden={activeSlide !== 0}
        >
          <ChampionshipBanner />
        </div>

        <div
          className={`overview-carousel-slide ${
            activeSlide === 1 ? 'is-active' : ''
          }`}
          aria-hidden={activeSlide !== 1}
        >
          <FinalMatchBanner />
        </div>
      </div>

      <div className="overview-carousel-controls">
        <button
          type="button"
          className={`overview-carousel-dot ${
            activeSlide === 0 ? 'is-active' : ''
          }`}
          onClick={() => setActiveSlide(0)}
          aria-label="Exibir informações do campeonato"
          aria-current={activeSlide === 0 ? 'true' : undefined}
        />

        <button
          type="button"
          className={`overview-carousel-dot ${
            activeSlide === 1 ? 'is-active' : ''
          }`}
          onClick={() => setActiveSlide(1)}
          aria-label="Exibir banner da final"
          aria-current={activeSlide === 1 ? 'true' : undefined}
        />
      </div>
    </section>
  )
}
