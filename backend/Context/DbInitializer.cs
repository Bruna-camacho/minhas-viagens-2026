using Microsoft.EntityFrameworkCore;
using MinhasViagens.Api.Models;

namespace MinhasViagens.Api.Context;

public static class DbInitializer
{
    public static void Inicializar(AppDbContext context)
    {
        // Garante que o banco existe e todas as migrations foram aplicadas
        context.Database.Migrate();

        // Se já existem viagens cadastradas, não duplica os dados
        if (context.Viagens.Any())
        {
            return;
        }

        var viagens = new List<Viagem>
        {
            new()
            {
                Titulo = "Casamento da Raquel",
                Cidade = "Guará",
                Estado = "SP",
                DataInicio = new DateOnly(2026, 4, 18),
                DataFim = new DateOnly(2026, 4, 19),
                Relato = null,
                Latitude = -20.4302,
                Longitude = -47.8236,
                CaminhoFoto = "/fotos/casamento-da-raquel.jpeg"
            },
            new()
            {
                Titulo = "Show Luan Santana",
                Cidade = "Ribeirão Preto",
                Estado = "SP",
                DataInicio = new DateOnly(2026, 9, 18),
                DataFim = new DateOnly(2026, 9, 20),
                Relato = null,
                Latitude = -21.1704,
                Longitude = -47.8103,
                CaminhoFoto = "/fotos/show-luan-santana.jpeg"
            },
            new()
            {
                Titulo = "Evento B3 Career Summit 2026",
                Cidade = "São Paulo",
                Estado = "SP",
                DataInicio = new DateOnly(2026, 9, 25),
                DataFim = new DateOnly(2026, 9, 27),
                Relato = null,
                Latitude = -23.5505,
                Longitude = -46.6333,
                CaminhoFoto = "/fotos/evento-b3-career-summit-2026.jpeg"
            },
            new()
            {
                Titulo = "Festa TUSCA",
                Cidade = "São Carlos",
                Estado = "SP",
                DataInicio = new DateOnly(2026, 10, 9),
                DataFim = new DateOnly(2026, 10, 10),
                Relato = null,
                Latitude = -22.0087,
                Longitude = -47.8909,
                CaminhoFoto = "/fotos/festa-tusca.jpeg"
            },
            new()
            {
                Titulo = "Aniversário PyLadies",
                Cidade = "São Carlos",
                Estado = "SP",
                DataInicio = new DateOnly(2026, 11, 14),
                DataFim = new DateOnly(2026, 11, 14),
                Relato = null,
                // Coordenada levemente deslocada (~1 km) dentro de São Carlos para não sobrepor o pino da Festa TUSCA
                Latitude = -22.0180,
                Longitude = -47.8820,
                CaminhoFoto = "/fotos/aniversario-pyladies.jpeg"
            },
            new()
            {
                Titulo = "Pacu Parque Aquático",
                Cidade = "Mineiros do Tietê",
                Estado = "SP",
                DataInicio = new DateOnly(2026, 11, 20),
                DataFim = new DateOnly(2026, 11, 20),
                Relato = null,
                Latitude = -22.4094,
                Longitude = -48.4506,
                CaminhoFoto = "/fotos/pacu-parque-aquatico.jpeg"
            },
            new()
            {
                Titulo = "Evento DevFest",
                Cidade = "Campinas",
                Estado = "SP",
                DataInicio = new DateOnly(2026, 11, 27),
                DataFim = new DateOnly(2026, 11, 29),
                Relato = null,
                Latitude = -22.9056,
                Longitude = -47.0608,
                CaminhoFoto = "/fotos/evento-dev-fest.jpeg"
            },
            new()
            {
                Titulo = "Passeio de Trem",
                Cidade = "Jaguariúna",
                Estado = "SP",
                DataInicio = new DateOnly(2026, 11, 28),
                DataFim = new DateOnly(2026, 11, 28),
                Relato = null,
                Latitude = -22.7058,
                Longitude = -46.9862,
                CaminhoFoto = "/fotos/passeio-de-trem.jpeg"
            },
            new()
            {
                Titulo = "Natal das Luzes",
                Cidade = "Holambra",
                Estado = "SP",
                DataInicio = new DateOnly(2026, 12, 12),
                DataFim = new DateOnly(2026, 12, 12),
                Relato = null,
                Latitude = -22.6331,
                Longitude = -47.0556,
                CaminhoFoto = "/fotos/holambra.jpeg"
            }
        };

        context.Viagens.AddRange(viagens);
        context.SaveChanges();
    }
}
