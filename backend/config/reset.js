// backend/config/reset.js
import { pool } from "./database.js";

async function createTables() {
  try {
    // Create spots table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS spots (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        description TEXT,
        image_url TEXT,
        location VARCHAR(255),
        google_maps TEXT,
        hours VARCHAR(100),
        category VARCHAR(50),
        rating DECIMAL,
        contact VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("Spots table created successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Error creating table:", err);
    process.exit(1);
  }
}

createTables();
