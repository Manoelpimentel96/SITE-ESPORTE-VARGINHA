import { Link } from 'react-router-dom'

import "../../../../../styles/public/Overview/ChampionshipBanner.css";

export default function ChampionshipBanner() {
  return (
    <section className="overview-banner overview-banner-championship">
      <div className="overview-banner-content">
        <span className="overview-banner-eyebrow">
          ESPORTE · COMUNIDADE · TRADIÇÃO
        </span>

        <h1>Campeonato Vila de Varginha</h1>

        <p>
          Uma competição que reúne equipes, atletas e torcedores,
          fortalecendo a paixão pelo futebol e a tradição esportiva
          da nossa comunidade.
        </p>

        <Link
          to="/portal/partidas"
          className="overview-banner-link"
        >
          Acompanhar campeonato
        </Link>
      </div>

      <div
        className="overview-banner-decoration"
        aria-hidden="true"
      >
        <span>V</span>
      </div>

      <span className="overview-banner-index" aria-hidden="true">
        01 / 02
      </span>
    </section>
  )
}