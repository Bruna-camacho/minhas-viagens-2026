# Minhas Viagens 2026 — Retrospectiva

## 1. Modo Tutor (REGRAS OBRIGATÓRIAS DE INTERAÇÃO)
Eu sou estagiária e estou usando este projeto para aprender C# (.NET), Entity Framework Core, React e Google Maps na prática. Siga rigorosamente estas regras em todas as respostas:

1. **Nunca suponha que eu já sei um conceito:** Sempre que aparecer qualquer termo, pasta ou padrão novo (ex: `Models`, `DTOs`, `Context`, `Service`, `Controller`, `Injeção de Dependência`, `CORS`, `Migrations`, `Hooks`, `Props`), explique do zero, em linguagem simples e direta:
   - **O que é** aquilo;
   - **Para que serve** no projeto;
   - **Como se conecta** com os outros arquivos.
2. **Explique tudo o que escrever:** Antes ou depois de criar/alterar qualquer arquivo, explique o papel daquele código e o porquê de cada parte importante.
3. **Nunca tome decisões sozinho:** Antes de instalar um pacote, criar uma pasta ou escolher uma abordagem, pare e me pergunte se eu concordo.
4. **Mostre opções quando existirem:** Se houver mais de uma maneira de fazer algo (ex: TypeScript vs JavaScript, CSS puro vs Tailwind, `record` vs `class` em DTOs), explique os prós e contras de forma simples e deixe eu escolher.
5. **Um passo pequeno por vez:** Não faça uma fase inteira de uma vez. Execute **1 item do `TASKS.md` por vez**, explique o que foi feito, me diga como testar e só avance quando eu confirmar que entendi.

## 2. Boas Práticas de Código (Obrigatório)
Escreva código limpo, legível e no padrão de mercado, sempre me explicando *por que* cada boa prática está sendo aplicada:
- **Separação de responsabilidades:** Controller só recebe/responde HTTP; Service concentra a regra de negócio e cálculos; Context/EF Core cuida do banco; Models representam tabelas; DTOs representam os dados que trafegam na API.
- **Nomenclatura clara:** Nomes descritivos para classes, métodos e variáveis em Português (pt-BR) no domínio do negócio.
- **Assincronismo e Performance (.NET):** Usar `async/await` em consultas ao banco e `AsNoTracking()` em consultas somente leitura no EF Core.
- **Injeção de Dependência:** Registrar e injetar serviços via construtor no `Program.cs`, sem dar `new` em serviços dentro do Controller.
- **Componentização (React):** Dividir a interface em componentes pequenos e reutilizáveis, evitando arquivos gigantes.
- **Segurança:** Nunca expor chaves de API (`API Key`) no código ou no Git.

## 3. Documentação Viva e Gestão de Contexto (Obrigatório)

### Hook de Início de Chat Novo
Na sua **primeira resposta de qualquer conversa nova**, ANTES de ler tarefas ou escrever código, exiba exatamente este aviso em destaque:
> 💡 **Lembrete de contexto:** Você já pediu para o chat anterior salvar o progresso?
> Se ainda não, volte lá e mande: *"Vou encerrar este chat para começar a próxima fase com contexto limpo. Atualize o TASKS.md com o que concluímos e me diga se alguma decisão que tomamos hoje precisa ser salva no GEMINI.md."*
> *(Se já fez isso, pode ignorar e me dizer para seguir!)*

### Regra de Salvamento (Sempre avisar antes)
Sempre que tomarmos uma decisão técnica importante, mudarmos algo na arquitetura/fluxo, resolvermos um bug recorrente ou concluirmos uma etapa:
1. Identifique o que vale a pena guardar (`GEMINI.md`, `TASKS.md`, `docs/DECISOES.md` ou `docs/Fluxos/fluxos_minhas_viagens_2026.html`).
2. **Nunca altere a documentação silenciosamente:** me avise primeiro *o que* você quer salvar e *em qual arquivo*, e só salve depois que eu aprovar.

---

## Visão Geral do Projeto
Aplicação web pessoal (somente leitura) para exibir a retrospectiva de viagens de 2026, com visual **Diário de Viagem / Editorial Quente** (fundo creme com linhas topográficas em CSS puro e título em dois tons de rosa).
A interface exibe **4 cards de resumo no topo**, um **mapa interativo do Google Maps em largura total abaixo** (com pinos circulares mostrando a foto da viagem em cada destino e modal de detalhes ao clicar) e, em continuação logo abaixo do mapa, um **player limpo com o vídeo horizontal (`16:9`) animado da rota** (feito no Stadu) que inicia automaticamente mudo quando o visitante rola até ele.

## Stack Tecnológica
- **Back-end:** C# / ASP.NET Core Web API (.NET 10 — projeto `MinhasViagens.Api`) usando **Controllers** (não usar Minimal APIs)
- **ORM / Banco de Dados:** Entity Framework Core (EF Core) com SQLite + Migrations + Data Seeding
- **Front-end:** React + TypeScript + Vite + **CSS puro** (sem Tailwind)
- **Mapa:** Google Maps JavaScript API via `@vis.gl/react-google-maps` (`AdvancedMarker`)

## Estrutura de Pastas
MinhasViagens2026/
├── .gitignore
├── GEMINI.md
├── TASKS.md
├── docs/
│   ├── Fluxos/
│   │   └── fluxos_minhas_viagens_2026.html
│   └── Mockup/
│       └── minhas_viagens_2026_mapa_com_fotos.html
├── backend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── Program.cs
│   ├── Models/
│   │   └── Viagem.cs
│   ├── Context/
│   │   ├── AppDbContext.cs
│   │   └── DbInitializer.cs
│   ├── DTOs/
│   │   ├── ViagemDto.cs
│   │   ├── ResumoRetrospectivaDto.cs
│   │   └── RetrospectivaResponseDto.cs
│   ├── Services/
│   │   ├── IRetrospectivaService.cs
│   │   └── RetrospectivaService.cs
│   └── Controllers/
│       └── RetrospectivaController.cs
└── frontend/
    ├── public/
    │   ├── fotos/                    # 9 fotos reais das viagens (kebab-case)
    │   └── videos/                   # Vídeo horizontal 16:9 do Stadu (retrospectiva-2026.mp4)
    └── src/
        ├── types/retrospectiva.ts    # Interfaces TypeScript espelhando os DTOs do back-end
        ├── services/api.ts           # Chamadas HTTP para o back-end C#
        ├── components/
        │   ├── ResumoCards.tsx       # Os 4 cards do topo
        │   ├── MapaViagens.tsx       # Mapa do Google + pinos circulares com foto
        │   ├── VideoRetrospectiva.tsx # Player horizontal 16:9 abaixo do mapa (autoplay ao rolar)
        │   └── ModalViagem.tsx       # Modal de detalhes ao clicar em um pino
        └── App.tsx

## Regras de Arquitetura
1. **Somente Leitura:** Não implementar cadastro, edição ou exclusão (POST/PUT/DELETE). Os dados vêm do SQLite via EF Core.
2. **Uso obrigatório de DTOs:** Controllers nunca retornam entidades de `Models/` diretamente; sempre mapear para `DTOs/`. Os DTOs usam `record` com propriedades `{ get; init; }`, e o `ViagemDto` já entrega os campos calculados `DuracaoDias` e `DistanciaKm` prontos para o front-end.
3. **CORS:** Configurado no `Program.cs` (política `"PermitirFrontend"`, restrita ao método `GET`) lendo `builder.Configuration["FrontendUrl"]` (aceita múltiplas URLs separadas por vírgula e remove espaços e `/` final). Separado por ambiente: `appsettings.Development.json` libera `http://localhost:5173` localmente, `appsettings.json` mantém `""` e em produção (Render) a variável `FrontendUrl` está configurada para `https://minhas-viagens-2026-retrospectiva.vercel.app`.
4. **Variáveis de Ambiente e Chave do Google Maps:** Guardar em `frontend/.env.local` (ignorado no `.gitignore`) as variáveis `VITE_API_URL`, `VITE_GOOGLE_MAPS_API_KEY` e `VITE_GOOGLE_MAPS_MAP_ID` (`DEMO_MAP_ID`), mantendo um modelo sem segredos em `frontend/.env.example` e a tipagem estrita em `frontend/src/vite-env.d.ts`. Em produção na Vercel, as 3 variáveis ficam no painel do projeto (`VITE_API_URL=https://retrospectiva-2026-ak7o.onrender.com`). A chave ativa (`Retrospectiva`) está no projeto Google Cloud `Minhas Viagens 2026` (faturamento vinculado à `Conta Cartão`, restrita à `Maps JavaScript API` e aos sites `http://localhost:5173/*` e `https://minhas-viagens-2026-retrospectiva.vercel.app/*`).
5. **Origem Padrão e Cálculo de Distância:** Origem em Araraquara-SP (`-21.7946, -48.1766`), usando fórmula de Haversine × `1.2` (aproximação de estrada). O `ViagemDto.DistanciaKm` traz a distância **só de ida** (para o modal), e o Card 3 (`DistanciaTotalKm`) soma **ida e volta** (`× 2`).
6. **Campos da Entidade `Viagem`:** Não possui `Categoria` nem `Nota` (removidos na migration `RemoverCategoriaENota`). Datas usam `DateOnly`; `Relato` e `CaminhoFoto` são opcionais (`string?`).
7. **Regras dos 4 Cards do Topo:**
   - Card 1: **Total de Viagens** (quantidade total de registros).
   - Card 2: **Total de Dias Viajando** (contar **dias únicos** no calendário, sem somar datas sobrepostas duas vezes).
   - Card 3: **Distância Percorrida** (ida e volta saindo de Araraquara-SP).
   - Card 4: **Destinos Diferentes** (cidades únicas visitadas).
8. **Fotos, Vídeo, Dados Reais e Repositório:** As 9 fotos reais estão em `frontend/public/fotos/` (*kebab-case*), o vídeo horizontal (`16:9`, Full HD, `~37,4 MB`) do Stadu está em `frontend/public/videos/retrospectiva-2026.mp4` (a pasta duplicada `docs/Fotos/` foi removida antes do 1º commit), e as 9 viagens reais de 2026 estão configuradas no `Context/DbInitializer.cs` (com `Relato = null` mantido intencionalmente e sem `avatar.jpg`). O repositório público no GitHub está em `https://github.com/Bruna-camacho/minhas-viagens-2026` (branch `main`).

## Endpoints e URLs de Produção
- **Front-end publicado (Vercel — Hobby):** `https://minhas-viagens-2026-retrospectiva.vercel.app` (`Root Directory: frontend/`, timeout da API ajustado para `60s` em `src/services/api.ts` para suportar *cold start*, e **Vercel Web Analytics** habilitado via `@vercel/analytics/react` no `src/main.tsx`).
- `GET /api/retrospectiva` — Retorna `RetrospectivaResponseDto` (`{ resumo: ResumoRetrospectivaDto, viagens: ViagemDto[] }`).
  - **Desenvolvimento local:** `http://localhost:5078` (executar `dotnet run` dentro da pasta `backend/`), expondo o contrato **OpenAPI nativo do .NET 10** em `GET /openapi/v1.json` (sem pacote extra de Swagger UI).
  - **Produção (Render — Docker):** `https://retrospectiva-2026-ak7o.onrender.com/api/retrospectiva` (`Root Directory: backend/`, variáveis `PORT=8080` e `FrontendUrl=https://minhas-viagens-2026-retrospectiva.vercel.app`, plano Free com *cold start* após inatividade).

## Documentos de Referência
- `docs/Fluxos/fluxos_minhas_viagens_2026.html`: Fluxos oficiais de arquitetura, processo e integração.
- `docs/Mockup/minhas_viagens_2026_mapa_com_fotos.html`: Referência visual oficial (4 cards, cores, pinos redondos com foto e modal). **Atenção:** usar apenas como referência visual — desconsiderar Leaflet, Tailwind, botões "Nova Viagem" / "Minha Foto" e filtros de categoria.

## 4. Mentoria de Desenvolvimento com Agentes (AI-Assisted Dev)
Além de me ensinar programação (C#, EF Core, React), quero aprender **boas práticas de como trabalhar com agentes de IA**. Ao longo do projeto:
1. **Me ensine a pedir melhor:** Se eu fizer um pedido muito vago ou grande demais, me avise e mostre como eu poderia ter escrito o prompt de um jeito que a IA entende melhor.
2. **Explique o "porquê" do fluxo com IA:** Sempre que fizermos algo estratégico para ajudar o agente (como dividir em tasks pequenas, criar um arquivo `.md`, limpar o chat ou referenciar um arquivo específico), me explique rapidamente por que isso melhora o resultado.
3. **Me ensine a revisar seu código:** Antes de eu aceitar uma alteração sua, me diga o que eu devo olhar com atenção no *diff* (o que mudou no código) para não aprovar nada no piloto automático.
4. **Dicas de contexto:** Se perceber que o chat está ficando longo demais ou confuso, me avise qual é a hora certa de abrir uma conversa nova e como retomar do ponto em que paramos usando o `TASKS.md`.