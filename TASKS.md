
# Tasks — Minhas Viagens 2026

## Fase 1: Back-end — Setup, EF Core e SQLite
- [x] Criar projeto ASP.NET Core Web API **com Controllers** (`--use-controllers`) dentro da pasta `backend/` (`MinhasViagens.Api`, .NET 10).
- [x] Instalar pacotes NuGet: `Microsoft.EntityFrameworkCore.Sqlite` e `Microsoft.EntityFrameworkCore.Design`.
- [x] Criar a entidade `Models/Viagem.cs` (Id, Titulo, Cidade, Estado, DataInicio, DataFim, Relato, Latitude, Longitude, CaminhoFoto — `Categoria` e `Nota` removidos na 2ª migration `RemoverCategoriaENota`).
- [x] Criar `Context/AppDbContext.cs` com `DbSet<Viagem>` e registrar o SQLite no `Program.cs`.
- [x] Gerar a primeira migration (`InitialCreate`), a 2ª migration (`RemoverCategoriaENota`) e aplicar no banco (`dotnet ef database update`).
- [x] Criar `Context/DbInitializer.cs` com as **9 viagens reais de 2026** (seed) e executar na inicialização do `Program.cs`.

## Fase 2: Back-end — DTOs, Regras de Negócio e API
- [x] Criar os DTOs em `DTOs/`: `ViagemDto.cs`, `ResumoRetrospectivaDto.cs` e `RetrospectivaResponseDto.cs`.
- [x] Criar `Services/RetrospectivaService.cs` com consultas EF Core/LINQ (`AsNoTracking()`), contagem de **dias únicos**, contagem de **Destinos Diferentes** (cidades únicas) e cálculo de distância ida/volta (Haversine saindo de Araraquara-SP).
- [x] Criar `Controllers/RetrospectivaController.cs` com `GET /api/retrospectiva`.
- [x] Remover arquivos de exemplo do template (`WeatherForecast.cs` e `Controllers/WeatherForecastController.cs`).
- [x] Configurar CORS no `Program.cs` liberando `http://localhost:5173`.
- [x] Testar o endpoint via Swagger/navegador para validar o JSON retornado.

## Fase 3: Front-end — Setup React + 4 Cards + Google Maps
- [x] Criar projeto React + TypeScript com Vite (`react-ts`) na pasta `frontend/` e instalar `@vis.gl/react-google-maps`.
- [x] Configurar `frontend/.env.local` (e modelo `.env.example`) com `VITE_GOOGLE_MAPS_API_KEY`, `VITE_GOOGLE_MAPS_MAP_ID` (`DEMO_MAP_ID`) e `VITE_API_URL`, além da tipagem em `src/vite-env.d.ts`.
- [x] Criar `src/services/api.ts` (com tipos em `src/types/retrospectiva.ts`) para consumir `GET /api/retrospectiva` e validar a integração no `App.tsx`.
- [x] Criar o componente `ResumoCards` replicando os **4 cards do topo** do `docs/Mockup/minhas_viagens_2026_mapa_com_fotos.html` (substituindo o 4º card por **Destinos Diferentes**), usando CSS puro.
- [x] Criar o componente `MapaViagens` usando `APIProvider`, `Map` e `AdvancedMarker` para exibir a foto circular de cada viagem no mapa (com fallback para `/fotos/avatar.jpg`, pino `Casa` em Araraquara e botão `Ver Todos`).
- [x] Criar o componente `ModalViagem` (`<dialog>` nativo) para abrir os detalhes (foto ampliada com opção de expandir, datas, duração, distância e relato opcional) ao clicar em uma fotinha.

## Fase 4: Acabamento e Personalização
- [x] *(9 fotos já copiadas de `docs/Fotos/` para `frontend/public/fotos/` na Fase 3)* Adicionar os relatos das viagens (opcional) no `Context/DbInitializer.cs` (e opcionalmente um `/fotos/avatar.jpg` padrão) — *decidido manter relatos vazios (`null`) e sem `avatar.jpg`*.
- [x] Configurar `.gitignore` na raiz ignorando `*.db`, `bin/`, `obj/`, `node_modules/`, `.env.local` e `docs/Fotos/*.mp4`.
- [x] Personalizar o visual da página no estilo **Diário de Viagem / Editorial Quente** (fundo creme `#faf4eb` com linhas topográficas em CSS puro, fonte `Fraunces` + `Inter`, selo `Retrospectiva 2026`, título `Minhas Viagens 2026` em dois tons de rosa e subtítulo **Clique nas fotinhas no mapa**, preservando os 4 cards e o mapa intactos).
- [x] Criar o componente `VideoRetrospectiva` (`frontend/src/components/VideoRetrospectiva.tsx`) exibindo apenas o vídeo horizontal `16:9` do Stadu (`frontend/public/videos/retrospectiva-2026.mp4`) abaixo do mapa, com início automático mudo ao rolar até o vídeo (`IntersectionObserver` + `loading="lazy"`) e pausa ao sair da tela.

## Fase 5: Deploy e Publicação
- [x] Ajustar o CORS no `backend/Program.cs` para ler a URL permitida de uma variável de ambiente (`FrontendUrl`), separada por ambiente (`appsettings.Development.json` para `http://localhost:5173` local e variável de ambiente em produção, aceitando múltiplas URLs separadas por vírgula e removendo `/` final).
- [x] Criar um `Dockerfile` (multi-stage build `.NET 10` Debian + usuário não-root `$APP_UID`) e `.dockerignore` na pasta `backend/` para empacotar a API .NET *(a ser validado no build do Render)*.
- [x] Subir o repositório completo para o GitHub (https://github.com/Bruna-camacho/minhas-viagens-2026 — público, com `.env.local` e `*.db` ignorados no `.gitignore` e pasta duplicada `docs/Fotos/` removida).
- [x] Fazer o deploy do `backend/` no Render (`https://retrospectiva-2026-ak7o.onrender.com`, Runtime Docker, `Root Directory: backend/`, `PORT=8080`) e validar que `GET /api/retrospectiva` responde em produção com as 9 viagens.
- [x] Fazer o deploy do `frontend/` na Vercel (`https://minhas-viagens-2026-retrospectiva.vercel.app`, `Root Directory: frontend/`, variáveis `VITE_API_URL`, `VITE_GOOGLE_MAPS_API_KEY` e `VITE_GOOGLE_MAPS_MAP_ID`, timeout de `60s` em `api.ts`, `FrontendUrl` configurado no Render e **Vercel Web Analytics** ativado via `@vercel/analytics`).
- [x] No Google Cloud Console, adicionar o domínio final da Vercel (`https://minhas-viagens-2026-retrospectiva.vercel.app/*`) nas restrições de referrer HTTP (Sites) da chave `Retrospectiva` do Google Maps.
- [x] Testar a aplicação publicada no navegador e no celular para validar o carregamento dos 4 cards, mapa, fotos, vídeo e Vercel Web Analytics.
 