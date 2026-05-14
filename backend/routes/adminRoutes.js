const express = require("express");
const {
  getAllUsers,
  toggleUserStatus,
  getAllPosts,
  getPostDetails,
  togglePostStatus
} = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect, admin);

// User management
router.get("/users", getAllUsers);
router.patch("/users/:id/toggle-status", toggleUserStatus);

// Post management
router.get("/posts", getAllPosts);
router.get("/posts/:id", getPostDetails);
router.patch("/posts/:id/toggle-status", togglePostStatus);

module.exports = router;