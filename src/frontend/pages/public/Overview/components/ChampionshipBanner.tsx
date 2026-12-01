/**
 * Banner de apresentação do campeonato.
 *
 * Responsabilidades:
 * - Mostrar o nome, a descrição e o botão para acompanhar o campeonato.
 *
 * Os textos ficam em overview.content.ts.
 * "position" (ex.: 01 / 02) é informado pelo carrossel.
 */

import { Link } from 'react-router-dom'

import { championshipBannerContent as content } from './overview.content'

import '../../../../../styles/public/Overview/OverviewBanners.css'

interface ChampionshipBannerProps {
  position?: string
}

export default function ChampionshipBanner({
  position,
}: ChampionshipBannerProps) {
  return (
    <section className="overview-banner overview-banner-championship">
      <div className="overview-banner-content">
        <span className="overview-banner-eyebrow">
          {content.eyebrow}
        </span>

        <h1>{content.title}</h1>

        <p>{content.description}</p>

        <Link
          to={content.linkTo}
          className="overview-banner-link"
        >
          {content.linkLabel}
        </Link>
      </div>

      <div
        className="overview-banner-decoration"
        aria-hidden="true"
      >
        <span>V</span>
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
