const jwt = require("jsonwebtoken");
const SuperAdmin = require("../models/SuperAdmin");

// Allows the request only if the Bearer token belongs to a SuperAdmin.
// Admin tokens are signed with the same secret, so we also confirm the
// user id exists in the SuperAdmin collection.
const superAdminMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ success: false, message: "No token provided. Access denied." });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const superAdmin = await SuperAdmin.findById(decoded.id).select("-password");
    if (!superAdmin) {
      return res.status(403).json({
        success: false,
        message: "Only SuperAdmins can perform this action.",
      });
    }

    req.superAdmin = superAdmin;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ success: false, message: "Token expired. Please login again." });
    }
    if (error.name === "JsonWebTokenError") {
      return res
        .status(401)
        .json({ success: false, message: "Invalid token. Access denied." });
    }
    return res
      .status(500)
      .json({ success: false, message: "Authentication error" });
  }
};

module.exports = superAdminMiddleware;
