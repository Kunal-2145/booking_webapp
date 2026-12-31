import express from "express";
import cors from "cors";
import bookingRoutes from "./routes/booking.routes.js";
import movieRoutes from "./routes/movies.routes.js"
import screenRoutes from "./routes/screen.routes.js";
import theatreRoutes from "./routes/theatre.routes.js"

const app = express();

app.use(cors());
app.use(express.json());

// Register routes
app.use("/api/v1/bookings", bookingRoutes);
app.use("/api/v1/movies",movieRoutes)
app.use("/api/v1/theatres",theatreRoutes)
app.use("/api/v1/screens", screenRoutes);

export default app;