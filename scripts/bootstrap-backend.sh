#!/usr/bin/env bash
# One-time creation of the .NET solution for M1. Run from the repository root.
set -euo pipefail

[ -d src/Hogar.Api ] && { echo "Backend already exists. Nothing to do."; exit 0; }

dotnet new sln -n Hogar

dotnet new classlib -o src/Hogar.Domain -n Hogar.Domain
dotnet new classlib -o src/Hogar.Application -n Hogar.Application
dotnet new classlib -o src/Hogar.Infrastructure -n Hogar.Infrastructure
dotnet new webapi --use-controllers -o src/Hogar.Api -n Hogar.Api
dotnet new xunit -o tests/Hogar.Api.Tests -n Hogar.Api.Tests

rm -f src/Hogar.*/Class1.cs tests/Hogar.Api.Tests/UnitTest1.cs
rm -f src/Hogar.Api/Controllers/WeatherForecastController.cs src/Hogar.Api/WeatherForecast.cs
rm -f src/Hogar.Api/*.http

dotnet sln add src/Hogar.Domain src/Hogar.Application src/Hogar.Infrastructure src/Hogar.Api tests/Hogar.Api.Tests

# Dependency direction: Api -> (Application, Infrastructure); Infrastructure -> Application -> Domain
dotnet add src/Hogar.Application reference src/Hogar.Domain
dotnet add src/Hogar.Infrastructure reference src/Hogar.Application
dotnet add src/Hogar.Api reference src/Hogar.Application src/Hogar.Infrastructure
dotnet add tests/Hogar.Api.Tests reference src/Hogar.Api

dotnet add src/Hogar.Api package Scalar.AspNetCore
dotnet add tests/Hogar.Api.Tests package Microsoft.AspNetCore.Mvc.Testing

cat > src/Hogar.Api/Program.cs <<'EOF'
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddProblemDetails();
builder.Services.AddOpenApi();

var app = builder.Build();

app.UseExceptionHandler();
app.UseStatusCodePages();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.MapGet("/api/health", () => Results.Ok(new { status = "healthy" }));
app.MapControllers();

app.Run();

// Makes the entry point visible to WebApplicationFactory<Program> in the test project.
public partial class Program;
EOF

mkdir -p src/Hogar.Api/Properties
cat > src/Hogar.Api/Properties/launchSettings.json <<'EOF'
{
  "$schema": "https://json.schemastore.org/launchsettings.json",
  "profiles": {
    "http": {
      "commandName": "Project",
      "dotnetRunMessages": true,
      "launchBrowser": false,
      "applicationUrl": "http://localhost:5080",
      "environmentVariables": { "ASPNETCORE_ENVIRONMENT": "Development" }
    }
  }
}
EOF

cat > src/Hogar.Api/appsettings.Development.json <<'EOF'
{
  "Logging": { "LogLevel": { "Default": "Information", "Microsoft.AspNetCore": "Warning" } },
  "ConnectionStrings": {
    "Default": "Host=localhost;Port=5432;Database=hogar;Username=hogar;Password=hogar_dev"
  }
}
EOF

cat > tests/Hogar.Api.Tests/HealthEndpointTests.cs <<'EOF'
using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;

namespace Hogar.Api.Tests;

public class HealthEndpointTests(WebApplicationFactory<Program> factory)
    : IClassFixture<WebApplicationFactory<Program>>
{
    [Fact]
    public async Task Health_returns_200_and_healthy_status()
    {
        var client = factory.CreateClient();

        var response = await client.GetAsync("/api/health");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var body = await response.Content.ReadFromJsonAsync<HealthResponse>();
        Assert.Equal("healthy", body!.Status);
    }

    [Fact]
    public async Task Unknown_api_route_returns_404()
    {
        var client = factory.CreateClient();

        var response = await client.GetAsync("/api/does-not-exist");

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    private sealed record HealthResponse(string Status);
}
EOF

dotnet build
dotnet test
echo "M1 backend ready."
