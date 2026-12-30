using Microsoft.EntityFrameworkCore;
using MinhasViagens.Api.Models;

namespace MinhasViagens.Api.Context;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Viagem> Viagens => Set<Viagem>();
}
