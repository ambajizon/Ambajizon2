import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
    schema: "prisma/schema.prisma",
    migrations: {
        path: "prisma/migrations",
    },
    datasource: {
        // Runtime uses 'url' (DATABASE_URL - Pooler)
        url: process.env.DATABASE_URL,
    },
});
