# Hogar

Animal adoption and management platform for organizations and shelters. A multi-organization SaaS product (B2B2C), built to help shelters manage animals, adoption requests, and their teams.

**Status:** Work in progress.

## Tech Stack

- **Backend:** ASP.NET Core Web API, C# and .NET 10
- **Frontend:** React, TypeScript, Vite and Tailwind CSS v4
- **Database:** PostgreSQL 17
- **Testing:** xUnit, Vitest and React Testing Library
- **Infrastructure:** Docker Compose and GitHub Actions

## Project Structure

```text
hogar/
├── .github/              # CI workflows
├── docs/                 # Project documentation
├── scripts/              # Development scripts
├── src/
│   ├── Hogar.Api/
│   ├── Hogar.Application/
│   ├── Hogar.Domain/
│   └── Hogar.Infrastructure/
├── tests/
│   └── Hogar.Api.Tests/
├── web/                  # React application
├── docker-compose.yml
├── Hogar.slnx
└── README.md
```

## Prerequisites

- .NET 10 SDK
- Node.js and npm
- Docker Desktop with Docker Compose
- Git

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yerandis/hogar.git
cd hogar
```

### 2. Configure environment variables

Create your local environment file from the example:

**PowerShell:**

```powershell
Copy-Item .env.example .env
```

**Bash:**

```bash
cp .env.example .env
```

If the default PostgreSQL port (`5432`) is already in use, change `POSTGRES_PORT` in `.env` to an available local port.

### 3. Start PostgreSQL

```bash
docker compose up -d db
```

Check the container status:

```bash
docker compose ps
```

Wait until the database reports a healthy status.

### 4. Run the backend

From the repository root:

```bash
dotnet restore
dotnet run --project src/Hogar.Api
```

The API is available at:

- **API:** http://localhost:5067
- **Health check:** http://localhost:5067/api/health
- **OpenAPI document:** http://localhost:5067/openapi/v1.json

### 5. Run the frontend

Open a second terminal:

```bash
cd web
npm ci
npm run dev
```

The frontend is available at:

- **Web application:** http://localhost:5173

The Vite development server proxies `/api` requests to the backend.

## Running Tests

### Backend

From the repository root:

```bash
dotnet test
```

### Frontend

From the `web/` directory:

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## Documentation

- [Product Brief](PRODUCT_BRIEF.md)
- [Architecture](ARCHITECTURE.md)
- [Design Specification](docs/DESIGN_SPEC.md)
- [Compatibility Model](docs/COMPATIBILITY_MODEL.md) *(Extended MVP, proposed)*
- [Architecture Extension](docs/ARCHITECTURE_EXTENSION.md) *(Extended MVP, proposed)*
- [Design System](DESIGN_SYSTEM.md)
- [Development Plan](DEVELOPMENT_PLAN.md)

## Project Status

The initial development environment and project skeleton are complete. Development is organized into incremental modules, with automated checks running through GitHub Actions.

