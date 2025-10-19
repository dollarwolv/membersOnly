const { Pool } = require("pg");
require("dotenv").config();

const isProd = process.env.NODE_ENV === "production";

const pool = new Pool({
  host: "localhost",
  database: "members_only",
  port: 5432,

  // later
  //   connectionString: process.env.DATABASE_URL,
  //   ssl: isProd ? { rejectUnauthorized: false } : { rejectUnauthorized: false },
});

module.exports = pool;
