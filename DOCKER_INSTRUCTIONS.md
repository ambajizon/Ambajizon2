# How to Run Migrations with Docker
(Use this if local network blocks port 5432)

## Prerequisites
1.  Docker installed and running.
2.  `.env` file must have:
    - `DATABASE_URL` (Pooler, port 6543)
    - `DIRECT_DATABASE_URL` (Direct, port 5432)

## Steps
1.  **Start App**:
    ```bash
    npm run docker:up
    ```
    This builds the app and starts it on port 3000.

2.  **Run Migrations**:
    ```bash
    npm run docker:migrate
    ```
    This runs a temporary container that connects to port 5432 (Direct DB) and applies schema changes.

## Troubleshooting
- If `docker:migrate` fails with "Host Not Found", ensure your Supabase project is ACTIVE.
- If it fails with SSL error, you may need to add `?sslmode=no-verify` to `DIRECT_DATABASE_URL`.
