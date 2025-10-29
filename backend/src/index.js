import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./services/db.js";
import jobRoutes from "./routes/jobRoutes.js";
import optimizeRoutes from "./routes/optimizeRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/optimize", optimizeRoutes);
app.use("/api/jobcards", jobRoutes);

const PORT = process.env.PORT || 4000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("✅ PostgreSQL connected successfully");

    // Sync models with DB
    await sequelize.sync({ alter: true });
    console.log("📦 Database synchronized");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Database connection error:", error);
  }
}

startServer();
