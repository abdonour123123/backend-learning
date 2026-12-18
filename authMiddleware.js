import crypto from "crypto";
import jwt from "jsonwebtoken";

function secretFingerprint(value = "") {
  return crypto.createHash("sha256").update(value).digest("hex").slice(0, 8);
}

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authorization header missing or invalid",
    });
  }

  const token = authHeader
    .slice(7)
    .trim()
    .replace(/^"(.*)"$/, "$1");

  if (!token) {
    return res.status(401).json({
      message: "Token is missing",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
      errorName: error.name,
      errorMessage: error.message,
      hasSecret: Boolean(process.env.JWT_SECRET),
      verifySecretFp: secretFingerprint(process.env.JWT_SECRET),
    });
  }
}

export default authMiddleware;
