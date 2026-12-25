import logger from "./utils/logger.js";

function errorMiddleware(err, req, res, next) {
  const statusCode = err.statusCode || 500;

  const message =
    process.env.NODE_ENV === "production" && statusCode === 500
      ? "Internal Server Error"
      : err.message;

  logger.error("Request failed", {
    errorMessage: err.message,
    statusCode,
    method: req.method,
    url: req.originalUrl,
  });

  res.status(statusCode).json({
    success: false,
    message,
  });
}

export default errorMiddleware;
