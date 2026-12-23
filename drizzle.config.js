import { loadEnvConfig } from "@next/env";

// drizzle-kit only reads .env by itself, and the settings live in .env.local.
loadEnvConfig(process.cwd());

/** @type { import("drizzle-kit").Config } */
export default {
    schema: "./utils/schema.js",
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DRIZZLE_DB_URL,
    }
};
