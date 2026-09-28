const express = require("express");

const { 
  getProfile,
  getUserProfile,
  updateProfile, 
  followUser, 
  unfollowUser 
} = require('../controllers/userController');

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

// Public profile of any user (placed after /profile so "profile" isn't
// captured as an :id)
router.get("/:id", getUserProfile);

router.post("/:id/follow", protect, followUser);
router.post("/:id/unfollow", protect, unfollowUser);

module.exports = router;