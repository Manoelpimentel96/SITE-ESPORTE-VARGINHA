/**
 * Utilitários de apresentação da Visão geral.
 *
 * Apenas formatação de datas, horários e saldo de gols.
 * Os números e a classificação vêm prontos do backend.
 */

import type {
  PublicMatch,
} from '../../../../../backend/modules/public/public.types'

/** Data no padrão brasileiro (ex.: 01/03/2026) ou "Data a definir". */
export function formatMatchDate(value: string | null): string {
  if (!value) return 'Data a definir'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return 'Data a definir'

  return date.toLocaleDateString('pt-BR')
}

/** Horário no padrão brasileiro (ex.: 15:00) ou "Horário a definir". */
export function formatMatchTime(value: string | null): string {
  if (!value) return 'Horário a definir'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return 'Horário a definir'

  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

/** Dia e mês abreviado separados, para o selo de data (ex.: "01" e "mar"). */
export function getDayAndMonth(
  value: string | null,
): { day: string; month: string } | null {
  if (!value) return null

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return null

  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: date
      .toLocaleDateString('pt-BR', { month: 'short' })
      .replace('.', ''),
  }
}

/** Rodada, fase ou, na falta delas, "Competição". */
export function getMatchStage(match: PublicMatch): string {
  return match.round ?? match.phase ?? 'Competição'
}

/** Saldo de gols com sinal explícito para os positivos (+3, 0, -2). */
export function formatGoalDifference(value: number): string {
  return value > 0 ? `+${value}` : String(value)
}
