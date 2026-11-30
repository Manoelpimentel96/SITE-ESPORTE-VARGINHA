/**
 * Utilitários de apresentação da página de classificação.
 *
 * Contém apenas ordenação, formatação e rótulos usados pelos componentes.
 * A classificação em si (pontos, saldo, posição) vem pronta do backend.
 */

import type {
  PublicMatch,
} from '../../../../../backend/modules/public/public.types'

/** Só anima o carrossel a partir deste número de partidas. */
export const MIN_MATCHES_TO_ANIMATE = 3

/**
 * Quantidade mínima de cartões em cada metade do carrossel animado.
 * Garante que a metade seja mais larga que a tela, para o laço nunca mostrar vazio.
 */
export const MIN_CARDS_PER_GROUP = 10

/** Ordena as partidas por fase, grupo, rodada e, por fim, data. */
export function compareHierarchy(
  first: PublicMatch,
  second: PublicMatch,
): number {
  const firstHierarchy = [
    first.phase,
    first.group,
    first.round,
  ]

  const secondHierarchy = [
    second.phase,
    second.group,
    second.round,
  ]

  for (let index = 0; index < firstHierarchy.length; index += 1) {
    const firstValue = firstHierarchy[index] ?? ''
    const secondValue = secondHierarchy[index] ?? ''

    const comparison = firstValue.localeCompare(
      secondValue,
      'pt-BR',
      { numeric: true, sensitivity: 'base' },
    )

    if (comparison !== 0) {
      return comparison
    }
  }

  const firstDate = first.scheduledAt
    ? new Date(first.scheduledAt).getTime()
    : null

  const secondDate = second.scheduledAt
    ? new Date(second.scheduledAt).getTime()
    : null

  if (firstDate === null && secondDate === null) return 0
  if (firstDate === null) return 1
  if (secondDate === null) return -1

  return firstDate - secondDate
}

/** Data e hora no padrão brasileiro (ex.: 01/03/2026 15:00). */
export function formatMatchDate(date: string | null): string {
  if (!date) return 'Data a definir'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Data a definir'
  }

  return parsedDate.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/** Rótulo do status da partida, em maiúsculas. */
export function getMatchStatusLabel(status: PublicMatch['status']): string {
  switch (status) {
    case 'live':
      return 'AO VIVO'
    case 'scheduled':
      return 'AGENDADA'
    case 'postponed':
      return 'ADIADA'
    case 'cancelled':
      return 'CANCELADA'
    case 'finished':
      return 'ENCERRADA'
    default:
      return status
  }
}

/** Saldo de gols com sinal explícito para os positivos (+3, 0, -2). */
export function formatGoalDifference(value: number): string {
  return value > 0 ? `+${value}` : String(value)
}
