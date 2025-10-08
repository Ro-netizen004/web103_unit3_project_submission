import express from "express"
import { pool } from "../config/database.js";

const router = express.Router();

// Example: spots route placeholder
router.get("/", async (_, res) => {

    try{
        const result = await pool.query("SELECT * FROM spots");
        res.json(result.rows);
    }
    catch(err){
        console.error("Error fetching spots:", err.message);
        res.status(500).json({ error: "Failed to fetch spots" });
    }
});

router.post("/", (_, res) => {
    res.status(201).send("The spot has been created!");
})

// backend route
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const spotResult = await pool.query("SELECT * FROM spots WHERE id = $1", [id]);
    if (spotResult.rows.length === 0) return res.status(404).json({ error: "Spot not found" });

    const spot = spotResult.rows[0];

    // Split category into words for partial matching
    const keywords = spot.category.split(" ").filter(Boolean);

    // Build dynamic query for related spots
    const conditions = keywords.map((_, i) => `category ILIKE $${i + 1}`).join(" OR ");
    const values = keywords.map((kw) => `%${kw}%`);

    // Exclude current spot
    const relatedResult = await pool.query(
      `SELECT * FROM spots WHERE (${conditions}) AND id != $${keywords.length + 1}`,
      [...values, id]
    );

    res.json({ spot, relatedSpots: relatedResult.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});



export default router;