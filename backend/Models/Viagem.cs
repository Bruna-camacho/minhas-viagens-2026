namespace MinhasViagens.Api.Models;

public class Viagem
{
    public int Id { get; set; }
    public string Titulo { get; set; } = string.Empty;
    public string Cidade { get; set; } = string.Empty;
    public string Estado { get; set; } = string.Empty;
    public DateOnly DataInicio { get; set; }
    public DateOnly DataFim { get; set; }
    public string? Relato { get; set; }
    public double Latitude { get; set; }
    public double Longitude { get; set; }
    public string? CaminhoFoto { get; set; }
}
