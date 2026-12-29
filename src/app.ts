import express from "express";
import cors from "cors";
import bookingRoutes from "./routes/booking.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Register routes
app.use("/api/v1/bookings", bookingRoutes);

export default app;