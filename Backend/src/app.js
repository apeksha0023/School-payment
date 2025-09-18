import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import config from "./config.js";
import logger from "./utils/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/auth.routes.js";
import paymentsRoutes from "./routes/payments.routes.js";
import webhookRoutes from "./routes/webhook.routes.js";
import transactionsRoutes from "./routes/transactions.routes.js";

const app = express();

// Middleware
app.use(express.json());
app.use(logger);

// Enable CORS for frontend
app.use(
  cors({
    origin: "http://localhost:5173", // your Vite frontend URL
    credentials: true,
  })
);

// Routes with /api prefix
app.use("/api/auth", authRoutes);
app.use("/api/payments", paymentsRoutes);
app.use("/api/webhook", webhookRoutes);
app.use("/api/transactions", transactionsRoutes);

// Error handler
app.use(errorHandler);

// MongoDB connection
mongoose
  .connect(config.mongoUri)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err.message));

export default app;
