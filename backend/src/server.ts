import express, { Express, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import propertyRoutes from "./routes/properties";
import agentRoutes from "./routes/agents";

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());

// Routes
app.use("/api/properties", propertyRoutes);
app.use("/api/agents", agentRoutes);

// Health check
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
