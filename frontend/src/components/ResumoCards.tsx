import type { ResumoRetrospectiva } from '../types/retrospectiva'
import './ResumoCards.css'

interface ResumoCardsProps {
  resumo: ResumoRetrospectiva
}

export function ResumoCards({ resumo }: ResumoCardsProps) {
  const textoDias = resumo.totalDiasViajando === 1 ? 'dia' : 'dias'
  const textoCidades = resumo.destinosDiferentes === 1 ? 'cidade' : 'cidades'

  return (
    <section
      className="resumo-grid"
      aria-label="Resumo da retrospectiva de viagens de 2026"
    >
      {/* Card 1: Total de Viagens */}
      <article className="resumo-card">
        <div className="resumo-icone resumo-icone--azul" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            focusable="false"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
            />
          </svg>
        </div>
        <div className="resumo-texto">
          <p className="resumo-rotulo">Total de Viagens</p>
          <p className="resumo-valor">{resumo.totalViagens}</p>
        </div>
      </article>

      {/* Card 2: Total de Dias Viajando */}
      <article className="resumo-card">
        <div className="resumo-icone resumo-icone--indigo" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            focusable="false"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
            />
          </svg>
        </div>
        <div className="resumo-texto">
          <p className="resumo-rotulo">Total de Dias Viajando</p>
          <p className="resumo-valor">
            {resumo.totalDiasViajando} {textoDias}
          </p>
        </div>
      </article>

      {/* Card 3: Distância Percorrida (ida e volta) */}
      <article className="resumo-card">
        <div className="resumo-icone resumo-icone--esmeralda" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            focusable="false"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z"
            />
          </svg>
        </div>
        <div className="resumo-texto">
          <p className="resumo-rotulo">Distância Percorrida (ida/volta)</p>
          <p className="resumo-valor">
            {resumo.distanciaTotalKm.toLocaleString('pt-BR')} km
          </p>
        </div>
      </article>

      {/* Card 4: Destinos Diferentes */}
      <article className="resumo-card">
        <div className="resumo-icone resumo-icone--ambar" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            focusable="false"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5a17.92 17.92 0 0 1-8.716-2.247m0 0A8.966 8.966 0 0 1 3 12c0-1.264.26-2.466.733-3.559"
            />
          </svg>
        </div>
        <div className="resumo-texto">
          <p className="resumo-rotulo">Destinos Diferentes</p>
          <p className="resumo-valor">
            {resumo.destinosDiferentes} {textoCidades}
          </p>
        </div>
      </article>
    </section>
  )
}
