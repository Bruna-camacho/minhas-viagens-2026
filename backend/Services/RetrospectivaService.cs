using Microsoft.EntityFrameworkCore;
using MinhasViagens.Api.Context;
using MinhasViagens.Api.DTOs;
using MinhasViagens.Api.Models;

namespace MinhasViagens.Api.Services;

public class RetrospectivaService : IRetrospectivaService
{
    // Origem padrão: Araraquara - SP
    private const double LatitudeAraraquara = -21.7946;
    private const double LongitudeAraraquara = -48.1766;
    private const double RaioTerraKm = 6371.0;
    private const double FatorEstrada = 1.2;

    private readonly AppDbContext _context;

    public RetrospectivaService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<RetrospectivaResponseDto> ObterRetrospectivaAsync()
    {
        var viagens = await _context.Viagens
            .AsNoTracking()
            .OrderBy(v => v.DataInicio)
            .ThenBy(v => v.Id)
            .ToListAsync();

        var viagensDto = viagens.Select(v => new ViagemDto
        {
            Id = v.Id,
            Titulo = v.Titulo,
            Cidade = v.Cidade,
            Estado = v.Estado,
            DataInicio = v.DataInicio,
            DataFim = v.DataFim,
            Relato = v.Relato,
            Latitude = v.Latitude,
            Longitude = v.Longitude,
            CaminhoFoto = v.CaminhoFoto,
            DuracaoDias = CalcularDuracaoDias(v.DataInicio, v.DataFim),
            DistanciaKm = CalcularDistanciaIdaKm(
                LatitudeAraraquara,
                LongitudeAraraquara,
                v.Latitude,
                v.Longitude)
        }).ToList();

        var resumo = new ResumoRetrospectivaDto
        {
            TotalViagens = viagens.Count,
            TotalDiasViajando = CalcularTotalDiasUnicos(viagens),
            DistanciaTotalKm = viagensDto.Sum(v => v.DistanciaKm * 2),
            DestinosDiferentes = CalcularDestinosDiferentes(viagens)
        };

        return new RetrospectivaResponseDto
        {
            Resumo = resumo,
            Viagens = viagensDto
        };
    }

    private static int CalcularDuracaoDias(DateOnly dataInicio, DateOnly dataFim)
    {
        // Soma +1 para incluir o primeiro e o último dia (ex: 18/04 a 19/04 = 2 dias)
        var dias = dataFim.DayNumber - dataInicio.DayNumber + 1;
        return Math.Max(1, dias);
    }

    private static int CalcularTotalDiasUnicos(List<Viagem> viagens)
    {
        var diasUnicos = new HashSet<DateOnly>();

        foreach (var viagem in viagens)
        {
            for (var dia = viagem.DataInicio; dia <= viagem.DataFim; dia = dia.AddDays(1))
            {
                diasUnicos.Add(dia);
            }
        }

        return diasUnicos.Count;
    }

    private static int CalcularDestinosDiferentes(List<Viagem> viagens)
    {
        return viagens
            .Select(v => $"{v.Cidade.Trim()}|{v.Estado.Trim()}".ToUpperInvariant())
            .Distinct()
            .Count();
    }

    private static int CalcularDistanciaIdaKm(double lat1, double lon1, double lat2, double lon2)
    {
        var dLat = GrausParaRadianos(lat2 - lat1);
        var dLon = GrausParaRadianos(lon2 - lon1);

        var a = Math.Sin(dLat / 2) * Math.Sin(dLat / 2) +
                Math.Cos(GrausParaRadianos(lat1)) * Math.Cos(GrausParaRadianos(lat2)) *
                Math.Sin(dLon / 2) * Math.Sin(dLon / 2);

        var c = 2 * Math.Atan2(Math.Sqrt(a), Math.Sqrt(1 - a));
        var distanciaLinhaRetaKm = RaioTerraKm * c;

        return (int)Math.Round(distanciaLinhaRetaKm * FatorEstrada, MidpointRounding.AwayFromZero);
    }

    private static double GrausParaRadianos(double graus) => graus * Math.PI / 180.0;
}
