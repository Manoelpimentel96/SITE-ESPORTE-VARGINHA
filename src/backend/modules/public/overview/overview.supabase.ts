
import { matchesSupabaseRepository } from '../matches/matches.supabase.js'
import { teamsSupabaseRepository } from '../teams/teams.supabase.js'
import type { OverviewRepository } from './overview.repository.js'

export const overviewSupabaseRepository: OverviewRepository = {
  listTeams: teamsSupabaseRepository.listTeams,
  listMatches: matchesSupabaseRepository.listMatches,
}
