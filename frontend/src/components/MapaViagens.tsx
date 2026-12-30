import { useCallback, useEffect, useState } from 'react'
import {
  APIProvider,
  AdvancedMarker,
  Map,
  useMap,
} from '@vis.gl/react-google-maps'
import type { Viagem } from '../types/retrospectiva'
import './MapaViagens.css'

const ORIGEM_ARARAQUARA = {
  lat: -21.7946,
  lng: -48.1766,
}

const MAPA_INSTANCIA_ID = 'mapa-minhas-viagens-2026'
const FOTO_FALLBACK = '/fotos/avatar.jpg'

interface MapaViagensProps {
  viagens: Viagem[]
  viagemSelecionadaId: number | null
  onSelecionarViagem: (viagem: Viagem) => void
}

type EtapaImagem = 'foto' | 'avatar' | 'iniciais'

function obterIniciais(cidade: string): string {
  const palavras = cidade.trim().split(/\s+/).filter(Boolean)
  if (palavras.length >= 2) {
    return `${palavras[0][0]}${palavras[1][0]}`.toUpperCase()
  }
  return cidade.slice(0, 2).toUpperCase()
}

function FotoPino({ viagem }: { viagem: Viagem }) {
  const [etapa, setEtapa] = useState<EtapaImagem>(
    viagem.caminhoFoto ? 'foto' : 'avatar',
  )

  if (etapa === 'iniciais') {
    return (
      <span className="pino-iniciais" aria-hidden="true">
        {obterIniciais(viagem.cidade)}
      </span>
    )
  }

  const srcAtual =
    etapa === 'foto' && viagem.caminhoFoto ? viagem.caminhoFoto : FOTO_FALLBACK

  function tratarErroImagem() {
    if (etapa === 'foto') {
      setEtapa('avatar')
    } else {
      setEtapa('iniciais')
    }
  }

  return (
    <img
      src={srcAtual}
      alt={`Foto da viagem ${viagem.titulo} em ${viagem.cidade}`}
      width={52}
      height={52}
      decoding="async"
      onError={tratarErroImagem}
    />
  )
}

function calcularLimites(viagens: Viagem[]) {
  const latitudes = [ORIGEM_ARARAQUARA.lat, ...viagens.map((v) => v.latitude)]
  const longitudes = [ORIGEM_ARARAQUARA.lng, ...viagens.map((v) => v.longitude)]

  return {
    north: Math.max(...latitudes),
    south: Math.min(...latitudes),
    east: Math.max(...longitudes),
    west: Math.min(...longitudes),
  }
}

function ControleEnquadramento({ viagens }: { viagens: Viagem[] }) {
  const mapa = useMap(MAPA_INSTANCIA_ID)

  const enquadrarTodasAsViagens = useCallback(() => {
    if (!mapa) {
      return
    }

    mapa.fitBounds(calcularLimites(viagens), {
      top: 80,
      right: 64,
      bottom: 72,
      left: 64,
    })
  }, [mapa, viagens])

  useEffect(() => {
    enquadrarTodasAsViagens()
  }, [enquadrarTodasAsViagens])

  return (
    <button
      type="button"
      className="mapa-botao-ver-todos"
      onClick={enquadrarTodasAsViagens}
      title="Centralizar todas as viagens no mapa"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
        focusable="false"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
        />
      </svg>
      <span>Ver Todos</span>
    </button>
  )
}

export function MapaViagens({
  viagens,
  viagemSelecionadaId,
  onSelecionarViagem,
}: MapaViagensProps) {
  const [viagemEmFocoId, setViagemEmFocoId] = useState<number | null>(null)

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  const mapId = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID'

  if (!apiKey || apiKey === 'COLE_SUA_CHAVE_AQUI') {
    return (
      <section className="mapa-aviso" role="alert">
        <h2>Chave do Google Maps não configurada</h2>
        <p>
          Preencha <code>VITE_GOOGLE_MAPS_API_KEY</code> no arquivo{' '}
          <code>frontend/.env.local</code> e reinicie o servidor (
          <code>npm run dev</code>).
        </p>
      </section>
    )
  }

  return (
    <section
      className="mapa-container"
      aria-label="Mapa interativo das viagens de 2026"
    >
      <APIProvider apiKey={apiKey} language="pt-BR" region="BR">
        <Map
          id={MAPA_INSTANCIA_ID}
          className="mapa-canvas"
          mapId={mapId}
          defaultCenter={ORIGEM_ARARAQUARA}
          defaultZoom={7}
          gestureHandling="greedy"
          streetViewControl={false}
          mapTypeControl={false}
        >
          {/* Pino fixo de origem: Casa (Araraquara - SP) */}
          <AdvancedMarker
            position={ORIGEM_ARARAQUARA}
            title="Casa: Araraquara, SP"
            zIndex={1}
          >
            <div className="pino-casa">
              <div className="pino-casa-circulo" aria-hidden="true">
                🏠
              </div>
              <span className="pino-casa-etiqueta">Casa</span>
            </div>
          </AdvancedMarker>

          {/* Pinos circulares com foto de cada viagem */}
          {viagens.map((viagem) => {
            const estaSelecionada = viagemSelecionadaId === viagem.id
            const estaEmFoco = viagemEmFocoId === viagem.id
            const prioridadeZ = estaEmFoco ? 999 : estaSelecionada ? 500 : 10

            return (
              <AdvancedMarker
                key={viagem.id}
                position={{ lat: viagem.latitude, lng: viagem.longitude }}
                title={`${viagem.titulo} — ${viagem.cidade}, ${viagem.estado}`}
                zIndex={prioridadeZ}
                clickable
                onClick={() => onSelecionarViagem(viagem)}
                onMouseEnter={() => setViagemEmFocoId(viagem.id)}
                onMouseLeave={() =>
                  setViagemEmFocoId((atual) =>
                    atual === viagem.id ? null : atual,
                  )
                }
              >
                <div
                  className={
                    estaSelecionada
                      ? 'pino-viagem pino-viagem--selecionado'
                      : 'pino-viagem'
                  }
                >
                  <div className="pino-foto-circulo">
                    <FotoPino viagem={viagem} />
                  </div>
                  <div className="pino-pontinha" aria-hidden="true" />
                  <span className="pino-etiqueta">{viagem.cidade}</span>
                </div>
              </AdvancedMarker>
            )
          })}
        </Map>

        <ControleEnquadramento viagens={viagens} />
      </APIProvider>
    </section>
  )
}
