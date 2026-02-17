# Ambajizon Backend

Multi-tenant SaaS backend for Ambajizon platform.

## Setup

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Database Setup**
    - Ensure PostgreSQL is running.
    - Update `.env` with your `DATABASE_URL`.
    - Run migrations:
      ```bash
      npx prisma migrate dev --name init
      ```
    - Generate Prisma Client:
      ```bash
      npx prisma generate
      ```
      **Note:** If `prisma generate` fails, check your environment. The code currently uses a mock `PrismaService` to allow inspection. Once generated, uncomment the real implementation in `src/prisma/prisma.service.ts`.

3.  **Run Application**
    ```bash
    npm run start:dev
    ```

## API Documentation

Access Swagger UI at `http://localhost:3000/api` (when running).

## Architecture

- **NestJS**: Moudular architecture.
- **Prisma**: ORM for PostgreSQL.
- **TenantMiddleware**: Handles subdomain-based multi-tenancy.
