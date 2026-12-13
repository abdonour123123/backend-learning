function errorMiddleware(err, req, res, next) {
  const statusCode = err.statusCode || 500;

  const message =
    process.env.NODE_ENV === "production" && statusCode === 500
      ? "Internal Server Error"
      : err.message;

  res.status(statusCode).json({
    success: false,
    message,
  });
}

export default errorMiddleware;
