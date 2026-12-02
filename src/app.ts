import express from "express";
import healthRoutes from "./routes/health.routes";
import hotelRoutes from "./routes/hotel.routes";
import supplierARoutes from "./suppliers/supplierA";
import supplierBRoutes from "./suppliers/supplierB";

const app = express();

app.use(express.json());

// Health check.
app.use("/health", healthRoutes);

// Main hotel search API.
app.use("/api", hotelRoutes);

// Mock supplier APIs.
app.use("/supplierA", supplierARoutes);
app.use("/supplierB", supplierBRoutes);

export default app;