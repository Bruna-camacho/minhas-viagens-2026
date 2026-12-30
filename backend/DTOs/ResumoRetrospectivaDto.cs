namespace MinhasViagens.Api.DTOs;

public record ResumoRetrospectivaDto
{
    public int TotalViagens { get; init; }
    public int TotalDiasViajando { get; init; }
    public int DistanciaTotalKm { get; init; }
    public int DestinosDiferentes { get; init; }
}
