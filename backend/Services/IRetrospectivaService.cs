using MinhasViagens.Api.DTOs;

namespace MinhasViagens.Api.Services;

public interface IRetrospectivaService
{
    Task<RetrospectivaResponseDto> ObterRetrospectivaAsync();
}
