import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import customerRoutes from "./routes/customerRoutes";
import authRoutes from "./routes/authRoutes";
import { errorMiddleware } from "./middleware/errorMiddleware";
import shipmentRoutes from "./routes/shipmentRoutes";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "RBHU Operations API is running",
  });
});

app.use("/api/auth", authRoutes);

app.use(errorMiddleware);

app.use("/api/customers", customerRoutes);
app.use("/api/shipments", shipmentRoutes);
export default app;