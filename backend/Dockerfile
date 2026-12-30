# Estágio 1: Compilação (usa o SDK completo do .NET 10)
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Copia primeiro o .csproj e restaura os pacotes NuGet (aproveita o cache de camadas do Docker)
COPY MinhasViagens.Api.csproj ./
RUN dotnet restore MinhasViagens.Api.csproj

# Copia o restante do código-fonte e publica a API em modo Release
COPY . ./
RUN dotnet publish MinhasViagens.Api.csproj -c Release -o /app/publish /p:UseAppHost=false

# Estágio 2: Execução (imagem leve contendo apenas o runtime ASP.NET Core 10)
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app

# Porta HTTP padrão do ASP.NET Core em containers (também usada no deploy do Render)
EXPOSE 8080
ENV ASPNETCORE_HTTP_PORTS=8080

# Copia apenas os arquivos publicados do estágio anterior
COPY --from=build /app/publish ./

# Dá permissão ao usuário não-root ($APP_UID) na pasta /app para o SQLite criar o minhasviagens.db
RUN chown -R $APP_UID:$APP_UID /app

# Executa a API como usuário sem privilégios de administrador (boa prática de segurança)
USER $APP_UID

ENTRYPOINT ["dotnet", "MinhasViagens.Api.dll"]
