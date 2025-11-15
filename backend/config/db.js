import {Pool} from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
    user: process.env.DB_USER || "postgres",
    host: process.env.DB_HOST || "localhost",
    database: process.env.DB_NAME || "TTDN",
    password: process.env.DB_PASSWORD || "1",
    port: process.env.DB_PORT || 5432,
  });
  
pool.on("connect", () => {
    console.log("Connected to the Database");
})

pool.on("error", () => {
    console.log("Database error", err);
})

export default pool;