using Microsoft.AspNetCore.Mvc;
using MinhasViagens.Api.DTOs;
using MinhasViagens.Api.Services;

namespace MinhasViagens.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RetrospectivaController : ControllerBase
{
    private readonly IRetrospectivaService _retrospectivaService;

    public RetrospectivaController(IRetrospectivaService retrospectivaService)
    {
        _retrospectivaService = retrospectivaService;
    }

    [HttpGet]
    public async Task<ActionResult<RetrospectivaResponseDto>> ObterRetrospectiva()
    {
        var retrospectiva = await _retrospectivaService.ObterRetrospectivaAsync();
        return Ok(retrospectiva);
    }
}
