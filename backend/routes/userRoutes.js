const express = require("express");

const { 
  registerUser, 
  loginUser, 
  getProfile, 
  updateProfile, 
  followUser, 
  unfollowUser 
} = require('../controllers/userController');

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

router.post("/:id/follow", protect, followUser);
router.post("/:id/unfollow", protect, unfollowUser);

module.exports = router;