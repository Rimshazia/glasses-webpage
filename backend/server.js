import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js"; // your db connection

// Routes
import glassesRoutes from "./routes/glassesRoutes.js";


dotenv.config(); // must be at top

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/glasses", glassesRoutes);

// Connect DB and start server
const PORT = process.env.PORT || 5000;

connectDB() // connectDB returns a promise
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Failed:", err.message);
    process.exit(1); // exit if DB connection fails
  });
