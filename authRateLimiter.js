import rateLimit from "express-rate-limit";

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5,
  message: {
    success: false,
    message: "Too many authentication attempts. Try again later.",
  },
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

export default authRateLimiter;
