
import type { MatchesRepository } from '../matches/matches.repository.js'
import type { TeamsRepository } from '../teams/teams.repository.js'

export interface OverviewRepository
  extends Pick<TeamsRepository, 'listTeams'>,
    Pick<MatchesRepository, 'listMatches'> {}
