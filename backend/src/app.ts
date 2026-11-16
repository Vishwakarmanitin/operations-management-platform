
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import customerRoutes from "./routes/customerRoutes";
import authRoutes from "./routes/authRoutes";
import shipmentRoutes from "./routes/shipmentRoutes";
import chatRoutes from "./routes/chatRoutes";

import { errorMiddleware } from "./middleware/errorMiddleware";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Health Check
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "RBHU Operations API is running",
  });
});

// Swagger API Documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/shipments", shipmentRoutes);
app.use("/api/chat", chatRoutes);

// Error Handling (must be last)
app.use(errorMiddleware);

export default app;
