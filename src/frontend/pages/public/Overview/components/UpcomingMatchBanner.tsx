
import type { PublicMatch } from '../../../../../backend/modules/public/matches/matches.types.js'

type Props = {
  match: PublicMatch | null
}

export default function UpcomingMatchBanner({ match }: Props) {
  return (
    <section className="overview-banner overview-banner-upcoming">
      <div className="overview-banner-content">
        <span className="overview-banner-eyebrow">
          PRÓXIMO CONFRONTO
        </span>

        <h2>O próximo jogo está chegando</h2>

        {match ? (
          <>
            <div className="overview-match-teams">
              <strong>{match.homeTeam}</strong>
              <span>VS</span>
              <strong>{match.awayTeam}</strong>
            </div>

            <div className="overview-match-info">
              <span>
                {match.scheduledAt
                  ? new Date(match.scheduledAt).toLocaleDateString('pt-BR')
                  : 'Data a definir'}
              </span>

              <span>
                {match.scheduledAt
                  ? new Date(match.scheduledAt).toLocaleTimeString(
                      'pt-BR',
                      {
                        hour: '2-digit',
                        minute: '2-digit',
                      },
                    )
                  : 'Horário a definir'}
              </span>

              <span>{match.round ?? match.phase ?? 'Competição'}</span>
            </div>
          </>
        ) : (
          <p>
            Não há partidas futuras com data definida no calendário
            neste momento. Acompanhe as atualizações da competição.
          </p>
        )}

        <a
          href="/portal/partidas"
          className="overview-banner-link"
        >
          Consultar calendário
        </a>
      </div>
    </section>
  )
}
