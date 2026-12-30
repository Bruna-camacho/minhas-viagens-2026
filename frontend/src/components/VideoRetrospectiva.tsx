import { useEffect, useRef } from 'react'
import './VideoRetrospectiva.css'

const CAMINHO_VIDEO = '/videos/retrospectiva-2026.mp4'

export function VideoRetrospectiva() {
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) {
      return
    }

    const prefereMenosMovimento = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    let estavaVisivel = false

    const observador = new IntersectionObserver(
      (entradas) => {
        const entrada = entradas[0]
        if (!entrada) {
          return
        }

        const estaVisivel = entrada.isIntersecting

        if (estaVisivel && !estavaVisivel) {
          if (!prefereMenosMovimento.matches && !video.ended) {
            void video.play().catch(() => {
              // Se o navegador bloquear autoplay, o visitante ainda pode apertar Play nos controles
            })
          }
        } else if (!estaVisivel && estavaVisivel) {
          video.pause()
        }

        estavaVisivel = estaVisivel
      },
      { threshold: 0.35 },
    )

    observador.observe(video)

    const aoMudarPreferenciaMovimento = (evento: MediaQueryListEvent) => {
      if (evento.matches) {
        video.pause()
      }
    }

    prefereMenosMovimento.addEventListener(
      'change',
      aoMudarPreferenciaMovimento,
    )

    return () => {
      observador.disconnect()
      prefereMenosMovimento.removeEventListener(
        'change',
        aoMudarPreferenciaMovimento,
      )
    }
  }, [])

  return (
    <section
      className="video-secao"
      aria-label="Vídeo da retrospectiva de viagens de 2026"
    >
      <video
        ref={videoRef}
        className="video-player"
        controls
        muted
        playsInline
        preload="metadata"
        width={1920}
        height={1080}
        aria-label="Vídeo animado da rota de viagens de 2026"
        {...({ loading: 'lazy' } as Record<string, string>)}
      >
        <source src={CAMINHO_VIDEO} type="video/mp4" />
        Seu navegador não suporta a reprodução de vídeo em HTML5.
      </video>
    </section>
  )
}
