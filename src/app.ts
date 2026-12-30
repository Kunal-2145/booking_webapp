import express from "express";
import cors from "cors";
import bookingRoutes from "./routes/booking.routes.js";
import movieRoutes from "./routes/movies.routes.js"

const app = express();

app.use(cors());
app.use(express.json());

// Register routes
app.use("/api/v1/bookings", bookingRoutes);
app.use("/api/v1/movies",movieRoutes)

export default app;