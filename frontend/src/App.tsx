import { useEffect, useState } from 'react'
import { MapaViagens } from './components/MapaViagens'
import { ModalViagem } from './components/ModalViagem'
import { ResumoCards } from './components/ResumoCards'
import { VideoRetrospectiva } from './components/VideoRetrospectiva'
import { obterRetrospectiva } from './services/api'
import type { RetrospectivaResponse, Viagem } from './types/retrospectiva'
import './App.css'

function App() {
  const [dados, setDados] = useState<RetrospectivaResponse | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)
  const [viagemSelecionada, setViagemSelecionada] = useState<Viagem | null>(
    null,
  )

  useEffect(() => {
    const controlador = new AbortController()

    async function carregarDados() {
      try {
        setCarregando(true)
        setErro(null)

        const resultado = await obterRetrospectiva(controlador.signal)
        setDados(resultado)
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return
        }

        const mensagem =
          err instanceof Error
            ? err.message
            : 'Erro inesperado ao carregar a retrospectiva.'
        setErro(mensagem)
      } finally {
        if (!controlador.signal.aborted) {
          setCarregando(false)
        }
      }
    }

    void carregarDados()

    return () => {
      controlador.abort()
    }
  }, [])

  return (
    <div className="pagina">
      <header className="cabecalho">
        <div className="cabecalho-conteudo">
          <p className="cabecalho-badge">Retrospectiva 2026</p>
          <h1 className="cabecalho-titulo">
            Minhas Viagens <span className="cabecalho-ano">2026</span>
          </h1>
          <p className="cabecalho-subtitulo">Clique nas fotinhas no mapa</p>
        </div>
      </header>

      <main className="conteudo-principal">
        {carregando && (
          <div className="estado-caixa" role="status">
            Carregando retrospectiva da API...
          </div>
        )}

        {erro && (
          <div className="estado-caixa estado-caixa--erro" role="alert">
            <strong>Ops!</strong> {erro}
          </div>
        )}

        {!carregando && !erro && dados && (
          <>
            <ResumoCards resumo={dados.resumo} />

            <MapaViagens
              viagens={dados.viagens}
              viagemSelecionadaId={viagemSelecionada?.id ?? null}
              onSelecionarViagem={setViagemSelecionada}
            />

            <VideoRetrospectiva />

            <ModalViagem
              viagem={viagemSelecionada}
              onFechar={() => setViagemSelecionada(null)}
            />
          </>
        )}
      </main>
    </div>
  )
}

export default App
