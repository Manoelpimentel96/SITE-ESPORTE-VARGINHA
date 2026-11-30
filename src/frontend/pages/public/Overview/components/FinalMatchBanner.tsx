import { Link } from 'react-router-dom'

import "../../../../../styles/public/Overview/FinalMatchBanner.css";

export default function FinalMatchBanner() {
  return (
    <section className="overview-banner overview-banner-final">
      <div className="overview-banner-content">
        <span className="overview-banner-eyebrow">
          A GRANDE DECISÃO
        </span>

        <h2>Final do Campeonato</h2>

        <div className="overview-final-teams">
          <div className="overview-final-team">
            <span>FINALISTA</span>
            <strong>?</strong>
          </div>

          <span className="overview-final-versus">VS</span>

          <div className="overview-final-team">
            <span>FINALISTA</span>
            <strong>?</strong>
          </div>
        </div>

        <div className="overview-final-details">
          <div className="overview-final-detail">
            <span className="overview-final-detail-label">
              DATA
            </span>
            <strong>23 de dezembro</strong>
          </div>

          <div className="overview-final-detail">
            <span className="overview-final-detail-label">
              HORÁRIO
            </span>
            <strong>16h</strong>
          </div>

          <div className="overview-final-detail overview-final-detail-location">
            <span className="overview-final-detail-label">
              LOCAL
            </span>
            <strong>Campo Piquiá — Vila de Varginha</strong>
          </div>
        </div>

        <Link
          to="/portal/classificacao"
          className="overview-banner-link overview-final-link"
        >
          Acompanhar classificação
        </Link>
      </div>

      <span className="overview-banner-index" aria-hidden="true">
        02 / 02
      </span>
    </section>
  )
}
