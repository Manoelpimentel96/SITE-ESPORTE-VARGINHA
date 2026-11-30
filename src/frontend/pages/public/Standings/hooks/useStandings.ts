/**
 * Carrega a classificação da temporada e a atualiza automaticamente.
 *
 * Responsabilidades:
 * - Buscar a classificação pelo publicService.
 * - Repetir a busca a cada 5 segundos enquanto a página estiver aberta.
 * - Evitar nova renderização quando os dados não mudaram.
 * - Descartar respostas de uma temporada que não é mais a selecionada.
 */

import { useEffect, useState } from 'react'

import { publicService } from '../../../../../services/public/publicService'

import type {
  PublicStanding,
} from '../../../../../backend/modules/public/public.types'

type LoadedStandings = {
  seasonId: string
  rows: PublicStanding[]
}

type StandingsError = {
  seasonId: string
  message: string
}

/** Intervalo entre as atualizações automáticas (milissegundos). */
const REFRESH_INTERVAL = 5000

export function useStandings(seasonId: string) {
  const [standings, setStandings] = useState<LoadedStandings | null>(null)
  const [error, setError] = useState<StandingsError | null>(null)

  const loading =
    standings?.seasonId !== seasonId &&
    error?.seasonId !== seasonId

  useEffect(() => {
    let active = true
    let timeout: ReturnType<typeof setTimeout> | undefined

    async function loadStandings() {
      try {
        const rows = await publicService.getStandings(seasonId)

        if (!active) return

        setStandings((previous) => {
          if (
            previous?.seasonId === seasonId &&
            JSON.stringify(previous.rows) === JSON.stringify(rows)
          ) {
            return previous
          }

          return {
            seasonId,
            rows,
          }
        })

        setError(null)
      } catch (reason: unknown) {
        if (!active) return

        setError({
          seasonId,
          message:
            reason instanceof Error
              ? reason.message
              : 'Falha ao atualizar a classificação.',
        })
      } finally {
        if (active) {
          timeout = setTimeout(() => {
            void loadStandings()
          }, REFRESH_INTERVAL)
        }
      }
    }

    void loadStandings()

    return () => {
      active = false

      if (timeout) {
        clearTimeout(timeout)
      }
    }
  }, [seasonId])

  return {
    rows: standings?.seasonId === seasonId ? standings.rows : [],
    loading,
    error: error?.seasonId === seasonId ? error.message : '',
  }
}
