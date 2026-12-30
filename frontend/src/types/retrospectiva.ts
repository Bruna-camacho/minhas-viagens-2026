export interface Viagem {
  id: number
  titulo: string
  cidade: string
  estado: string
  dataInicio: string
  dataFim: string
  relato: string | null
  latitude: number
  longitude: number
  caminhoFoto: string | null
  duracaoDias: number
  distanciaKm: number
}

export interface ResumoRetrospectiva {
  totalViagens: number
  totalDiasViajando: number
  distanciaTotalKm: number
  destinosDiferentes: number
}

export interface RetrospectivaResponse {
  resumo: ResumoRetrospectiva
  viagens: Viagem[]
}
