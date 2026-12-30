namespace MinhasViagens.Api.DTOs;

public record ViagemDto
{
    public int Id { get; init; }
    public string Titulo { get; init; } = string.Empty;
    public string Cidade { get; init; } = string.Empty;
    public string Estado { get; init; } = string.Empty;
    public DateOnly DataInicio { get; init; }
    public DateOnly DataFim { get; init; }
    public string? Relato { get; init; }
    public double Latitude { get; init; }
    public double Longitude { get; init; }
    public string? CaminhoFoto { get; init; }

    // Campos calculados pelo Service (não existem na tabela do banco)
    public int DuracaoDias { get; init; }
    public int DistanciaKm { get; init; }
}
