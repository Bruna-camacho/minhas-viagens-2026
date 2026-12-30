import type { RetrospectivaResponse } from '../types/retrospectiva'

const API_BASE_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')
const TEMPO_LIMITE_MS = 60_000

export async function obterRetrospectiva(
  signal?: AbortSignal,
): Promise<RetrospectivaResponse> {
  if (!API_BASE_URL) {
    throw new Error(
      'Variável VITE_API_URL não configurada. Confira as variáveis de ambiente do front-end.',
    )
  }

  const url = `${API_BASE_URL}/api/retrospectiva`
  const tempoLimiteSignal = AbortSignal.timeout(TEMPO_LIMITE_MS)
  const sinalCombinado = signal
    ? AbortSignal.any([signal, tempoLimiteSignal])
    : tempoLimiteSignal

  let resposta: Response

  try {
    resposta = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: sinalCombinado,
    })
  } catch (erro) {
    if (erro instanceof DOMException && erro.name === 'TimeoutError') {
      throw new Error(
        'O servidor demorou mais do que o esperado para responder. Aguarde alguns instantes e tente novamente.',
        { cause: erro },
      )
    }

    if (erro instanceof DOMException && erro.name === 'AbortError') {
      throw erro
    }

    throw new Error(
      'Não foi possível conectar com o servidor da retrospectiva. Tente novamente em alguns instantes.',
      { cause: erro },
    )
  }

  if (!resposta.ok) {
    throw new Error(
      `A API respondeu com erro HTTP ${resposta.status} ao buscar a retrospectiva.`,
    )
  }

  const dados: RetrospectivaResponse = await resposta.json()
  return dados
}
