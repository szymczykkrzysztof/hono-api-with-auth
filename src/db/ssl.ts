import {readFileSync} from "node:fs";
import {env} from "../data/env.ts";

// Managed Postgres (e.g. Aiven) signs its server certificate with its own CA.
// Point DB_SSL_CA_PATH at that CA file to connect over verified TLS.
// Without it, SSL is disabled (local Docker database).
export const dbSsl = env.DB_SSL_CA_PATH
    ? {ca: readFileSync(env.DB_SSL_CA_PATH, "utf8"), rejectUnauthorized: true}
    : false;
