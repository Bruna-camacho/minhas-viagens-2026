namespace MinhasViagens.Api.DTOs;

public record RetrospectivaResponseDto
{
    public ResumoRetrospectivaDto Resumo { get; init; } = new();
    public List<ViagemDto> Viagens { get; init; } = [];
}
