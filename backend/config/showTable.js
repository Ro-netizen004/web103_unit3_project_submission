import { pool } from "./database.js";

const tableName = "spots"; 

async function showTable() {
  try {
    const result = await pool.query(`SELECT * FROM ${tableName}`);
    console.log(`Rows from table "${tableName}":`);
    console.table(result.rows);
  } catch (err) {
    console.error("Error fetching table data:", err.message);
  } finally {
    await pool.end();
  }
}

showTable();
