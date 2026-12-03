import {defineConfig} from "drizzle-kit";
import {env} from "./src/data/env.ts";
import {dbSsl} from "./src/db/ssl.ts";

export default defineConfig({
    out: "./src/db/migrations",
    schema: "./src/db/schema.ts",
    dialect: "postgresql",
    verbose: true,
    dbCredentials: {
        user: env.DB_USER,
        password: env.DB_PASSWORD,
        host: env.DB_HOST,
        port: env.DB_PORT,
        database: env.DB_NAME,
        ssl: dbSsl
    }
});
