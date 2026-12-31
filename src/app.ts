import express from "express";
import cors from "cors";
import bookingRoutes from "./routes/booking.routes.js";
import movieRoutes from "./routes/movies.routes.js"
import screenRoutes from "./routes/screen.routes.js";
import theatreRoutes from "./routes/theatre.routes.js"
import seatRoutes from "./routes/seat.routes.js";
import showRoutes from "./routes/show.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Register routes
app.use("/api/v1/bookings", bookingRoutes);
app.use("/api/v1/movies",movieRoutes)
app.use("/api/v1/theatres",theatreRoutes)
app.use("/api/v1/screens", screenRoutes);
app.use("/api/v1/seats", seatRoutes);
app.use("/api/v1/shows", showRoutes);

export default app;