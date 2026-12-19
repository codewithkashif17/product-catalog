require("dotenv").config();
const { Pool } = require("pg");

// Credentials come from the .env file, never from the code
const ssl =
  process.env.DB_SSL === "true" ? { rejectUnauthorized: true } : undefined;
const db = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL, ssl })
  : new Pool({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      ssl,
    });

module.exports = db;
