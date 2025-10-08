import express from "express";
import cors from "cors"; // for allowing frontend requests
import spotsRoutes from "./routes/spotsRoutes.js"


const server = express();
const PORT = process.env.PORT || 8080;

// --------------------
// Middleware
// --------------------

// Enable CORS so your React frontend can call the API
server.use(cors());

// Enable JSON parsing for incoming requests
server.use(express.json());

// --------------------
// Routes
server.use("/api/spots", spotsRoutes);
// --------------------

// --------------------
// Start server
// --------------------
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
