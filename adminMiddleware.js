import User from "./models/User.js";

async function adminMiddleware(req, res, next) {
  try {
    // Find the authenticated user in MongoDB
    const user = await User.findById(req.user.id);

    // Check if user exists
    if (!user) {
      return res.status(401).json({
        message: "Unauthorized: User not found",
      });
    }

    // Check if user is an admin
    if (user.role !== "admin") {
      return res.status(403).json({
        message: "Forbidden: Admins only",
      });
    }

    // Allow access
    next();
  } catch (error) {
    next(error);
  }
}

export default adminMiddleware;
