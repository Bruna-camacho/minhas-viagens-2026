import { useEffect, useId, useRef, useState } from 'react'
import type { Viagem } from '../types/retrospectiva'
import './ModalViagem.css'

const FOTO_FALLBACK = '/fotos/avatar.jpg'

const MESES_CURTOS = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
]

interface TemporalPlainDateLike {
  toLocaleString: (
    locales?: string,
    options?: Intl.DateTimeFormatOptions,
  ) => string
}

interface TemporalGlobalLike {
  PlainDate?: {
    from: (isoDate: string) => TemporalPlainDateLike
  }
}

function formatarDataCalendario(dataIso: string): string {
  const temporal = (globalThis as { Temporal?: TemporalGlobalLike }).Temporal
  if (temporal?.PlainDate) {
    return temporal.PlainDate.from(dataIso)
      .toLocaleString('pt-BR', { day: '2-digit', month: 'short' })
      .replace(/\.$/, '')
  }

  const [, mesStr, diaStr] = dataIso.split('-')
  const indiceMes = Number(mesStr) - 1
  const mes = MESES_CURTOS[indiceMes] ?? mesStr
  return `${diaStr} ${mes}`
}

function formatarPeriodo(dataInicio: string, dataFim: string): string {
  const inicio = formatarDataCalendario(dataInicio)
  if (dataInicio === dataFim) {
    return inicio
  }
  const fim = formatarDataCalendario(dataFim)
  return `${inicio} – ${fim}`
}

function obterIniciais(cidade: string): string {
  const palavras = cidade.trim().split(/\s+/).filter(Boolean)
  if (palavras.length >= 2) {
    return `${palavras[0][0]}${palavras[1][0]}`.toUpperCase()
  }
  return cidade.slice(0, 2).toUpperCase()
}

type EtapaImagem = 'foto' | 'avatar' | 'iniciais'

interface ConteudoModalProps {
  viagem: Viagem
  tituloId: string
  fotoExpandida: boolean
  onAlternarExpansao: () => void
  onFechar: () => void
}

function ConteudoModal({
  viagem,
  tituloId,
  fotoExpandida,
  onAlternarExpansao,
  onFechar,
}: ConteudoModalProps) {
  const [etapaImagem, setEtapaImagem] = useState<EtapaImagem>(
    viagem.caminhoFoto ? 'foto' : 'avatar',
  )

  const srcAtual =
    etapaImagem === 'foto' && viagem.caminhoFoto
      ? viagem.caminhoFoto
      : FOTO_FALLBACK

  const textoDuracao = viagem.duracaoDias === 1 ? 'dia' : 'dias'
  const relatoLimpo = viagem.relato?.trim() ?? ''

  function tratarErroImagem() {
    if (etapaImagem === 'foto') {
      setEtapaImagem('avatar')
    } else {
      setEtapaImagem('iniciais')
    }
  }

  return (
    <div className="modal-card">
      <div className="modal-foto-palco">
        {etapaImagem === 'iniciais' ? (
          <div className="modal-foto-iniciais" aria-hidden="true">
            <span>{obterIniciais(viagem.cidade)}</span>
          </div>
        ) : (
          <img
            src={srcAtual}
            alt={`Foto da viagem ${viagem.titulo} em ${viagem.cidade}, ${viagem.estado}`}
            className="modal-foto-img"
            decoding="async"
            onError={tratarErroImagem}
            onClick={onAlternarExpansao}
          />
        )}

        <button
          type="button"
          className="modal-botao-fechar"
          onClick={onFechar}
          aria-label="Fechar detalhes da viagem"
          autoFocus
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
            focusable="false"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        </button>

        {etapaImagem !== 'iniciais' && (
          <button
            type="button"
            className="modal-botao-expandir"
            onClick={onAlternarExpansao}
            aria-pressed={fotoExpandida}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              focusable="false"
            >
              {fotoExpandida ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 9V4.5M9 9H4.5M9 9 3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5 5.25 5.25"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
                />
              )}
            </svg>
            <span>{fotoExpandida ? 'Reduzir foto' : 'Ampliar foto'}</span>
          </button>
        )}
      </div>

      <div className="modal-corpo">
        <header className="modal-cabecalho">
          <h1 id={tituloId} className="modal-titulo">
            {viagem.titulo}
          </h1>
          <p className="modal-local">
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
                d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
              />
            </svg>
            <span>
              {viagem.cidade}, {viagem.estado}
            </span>
          </p>
        </header>

        <dl className="modal-metricas">
          <div className="modal-metrica">
            <dt className="modal-metrica-rotulo">Datas</dt>
            <dd className="modal-metrica-valor">
              {formatarPeriodo(viagem.dataInicio, viagem.dataFim)}
            </dd>
          </div>

          <div className="modal-metrica">
            <dt className="modal-metrica-rotulo">Duração</dt>
            <dd className="modal-metrica-valor">
              {viagem.duracaoDias} {textoDuracao}
            </dd>
          </div>

          <div className="modal-metrica">
            <dt className="modal-metrica-rotulo">Distância (ida)</dt>
            <dd className="modal-metrica-valor">
              ~{viagem.distanciaKm.toLocaleString('pt-BR')} km
            </dd>
          </div>
        </dl>

        {relatoLimpo && (
          <section className="modal-relato-secao" aria-label="Relato da viagem">
            <p className="modal-relato-rotulo">Relato</p>
            <p className="modal-relato-texto">{relatoLimpo}</p>
          </section>
        )}
      </div>
    </div>
  )
}

interface ModalViagemProps {
  viagem: Viagem | null
  onFechar: () => void
}

export function ModalViagem({ viagem, onFechar }: ModalViagemProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const tituloId = useId()
  const [viagemExpandidaId, setViagemExpandidaId] = useState<number | null>(
    null,
  )

  const fotoExpandida = viagem !== null && viagemExpandidaId === viagem.id

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) {
      return
    }

    if (viagem && !dialog.open) {
      dialog.showModal()
    } else if (!viagem && dialog.open) {
      dialog.close()
    }
  }, [viagem])

  // Fallback de clique fora (light-dismiss) para navegadores sem suporte nativo a closedby="any" (ex.: Safari)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) {
      return
    }

    const estaFora = (evento: PointerEvent) => {
      const rect = dialog.getBoundingClientRect()
      return (
        evento.clientX < rect.left ||
        evento.clientX > rect.right ||
        evento.clientY < rect.top ||
        evento.clientY > rect.bottom
      )
    }

    let pressionouFora = false

    const aoPressionar = (evento: PointerEvent) => {
      pressionouFora = estaFora(evento)
    }

    const aoSoltar = (evento: PointerEvent) => {
      if (pressionouFora && estaFora(evento)) {
        dialog.close()
      }
      pressionouFora = false
    }

    dialog.addEventListener('pointerdown', aoPressionar)
    dialog.addEventListener('pointerup', aoSoltar)

    return () => {
      dialog.removeEventListener('pointerdown', aoPressionar)
      dialog.removeEventListener('pointerup', aoSoltar)
    }
  }, [])

  function fecharModal() {
    setViagemExpandidaId(null)
    onFechar()
  }

  return (
    <dialog
      ref={dialogRef}
      className={
        fotoExpandida ? 'modal-viagem modal-viagem--expandido' : 'modal-viagem'
      }
      aria-labelledby={viagem ? tituloId : undefined}
      onClose={fecharModal}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {viagem && (
        <ConteudoModal
          key={viagem.id}
          viagem={viagem}
          tituloId={tituloId}
          fotoExpandida={fotoExpandida}
          onAlternarExpansao={() =>
            setViagemExpandidaId((atual) =>
              atual === viagem.id ? null : viagem.id,
            )
          }
          onFechar={fecharModal}
        />
      )}
    </dialog>
  )
}
