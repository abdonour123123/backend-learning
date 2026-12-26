import User from "./models/User.js";

async function ownerOrAdminMiddleware(req, res, next) {
  try {
    const requester = await User.findById(req.user.id).select("role");

    if (!requester) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    const isOwner = req.user.id === req.params.id;
    const isAdmin = requester.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: "You are not allowed to access this account",
      });
    }

    next();
  } catch (error) {
    next(error);
  }
}

export default ownerOrAdminMiddleware;
