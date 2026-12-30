using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MinhasViagens.Api.Migrations
{
    /// <inheritdoc />
    public partial class RemoverCategoriaENota : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Categoria",
                table: "Viagens");

            migrationBuilder.DropColumn(
                name: "Nota",
                table: "Viagens");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Categoria",
                table: "Viagens",
                type: "TEXT",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<int>(
                name: "Nota",
                table: "Viagens",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0);
        }
    }
}
