/**
 * Banner da final do campeonato.
 *
 * Responsabilidades:
 * - Mostrar os finalistas, a data, o horário e o local da final.
 * - Mostrar o botão para acompanhar a classificação.
 *
 * Os textos e os dados da final ficam em overview.content.ts.
 * "position" (ex.: 02 / 02) é informado pelo carrossel.
 */

import { Link } from 'react-router-dom'

import { finalMatchContent as content } from './overview.content'

import '../../../../../styles/public/Overview/OverviewBanners.css'

interface FinalMatchBannerProps {
  position?: string
}

export default function FinalMatchBanner({
  position,
}: FinalMatchBannerProps) {
  const [firstFinalist, secondFinalist] = content.finalists

  return (
    <section className="overview-banner overview-banner-final">
      <div className="overview-banner-content">
        <span className="overview-banner-eyebrow">
          {content.eyebrow}
        </span>

        <h2>{content.title}</h2>

        <div className="overview-final-teams">
          <div className="overview-final-team">
            <span>{firstFinalist.label}</span>
            <strong>{firstFinalist.name}</strong>
          </div>

          <span className="overview-final-versus">VS</span>

          <div className="overview-final-team">
            <span>{secondFinalist.label}</span>
            <strong>{secondFinalist.name}</strong>
          </div>
        </div>

        <div className="overview-final-details">
          {content.details.map((detail) => (
            <div
              key={detail.label}
              className={`overview-final-detail${
                detail.wide
                  ? ' overview-final-detail-location'
                  : ''
              }`}
            >
              <span className="overview-final-detail-label">
                {detail.label}
              </span>

              <strong>{detail.value}</strong>
            </div>
          ))}
        </div>

        <Link
          to={content.linkTo}
          className="overview-banner-link overview-final-link"
        >
          {content.linkLabel}
        </Link>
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
