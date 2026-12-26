import "dotenv/config";
import express from "express";
import connectDB from "./db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import errorMiddleware from "./errorMiddleware.js";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import logger from "./utils/logger.js";
import redisClient from "./utils/redis.js";

const app = express();

app.set("trust proxy", 1);
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(helmet());
app.use(
  morgan("combined", {
    stream: {
      write: (message) => logger.http(message.trim()),
    },
  }),
);
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: "Too many requests. Try again later.",
  validate: {
    forwardedHeader: false,
  },
});
app.use(limiter);
app.post("/test-refresh", (req, res) => {
  console.log("TEST REFRESH ROUTE HIT");

  res.json({ message: "Test route works!" });
});

console.log("TEST ROUTE REGISTERED");
app.use("/api/auth", authRoutes);
app.use("/", userRoutes);

// Centralized error handler

app.use(errorMiddleware);
// Start server after connecting to MongoDB
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};
logger.info("Server started successfully");
logger.warn("This is a warning");
logger.error("Something went wrong");
startServer();
