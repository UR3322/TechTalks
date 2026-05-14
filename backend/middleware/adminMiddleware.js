const admin = (req, res, next) => {
  // authMiddleware.js must run before this middleware
  // and attach the authenticated user to req.user
  if (!req.user) {
    return res.status(401).json({
      message: "Not authorized"
    });
  }

  // Allow access only to admin users
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Admin access required"
    });
  }

  next();
};

module.exports = { admin };