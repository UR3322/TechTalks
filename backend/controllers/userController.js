const User = require("../models/User");
const Post = require("../models/Post");
const notify = require("../utils/notify");

// ======================
// PROFILE MANAGEMENT
// ======================

const getProfile = async (req, res) => {
  res.json(req.user);
};

// Public profile of any user, with their visible posts
const getUserProfile = async (req, res) => {
  try {
    const profileUser = await User.findById(req.params.id).select("-password");

    if (!profileUser || !profileUser.isActive) {
      return res.status(404).json({ message: "User not found" });
    }

    const posts = await Post.find({ author: profileUser._id, isDisabled: false })
      .sort({ createdAt: -1 });

    res.json({ user: profileUser, posts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (req.body.username) user.username = req.body.username.trim();
    if (req.body.email) user.email = req.body.email.toLowerCase().trim();
    if (req.body.bio !== undefined) user.bio = req.body.bio;

    if (req.body.password) {
      if (req.body.password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }
      user.password = req.body.password; // hashed by the pre-save hook
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      username: updatedUser.username,
      email: updatedUser.email,
      bio: updatedUser.bio,
      role: updatedUser.role,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ======================
// FOLLOW / UNFOLLOW
// ======================

const followUser = async (req, res) => {
  try {
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot follow yourself" });
    }

    const userToFollow = await User.findById(req.params.id);

    if (!userToFollow || !userToFollow.isActive) {
      return res.status(404).json({ message: "User not found" });
    }

    const alreadyFollowing = req.user.following.some((id) => id.equals(userToFollow._id));

    if (alreadyFollowing) {
      return res.status(400).json({ message: "Already following user" });
    }

    // $addToSet keeps the arrays duplicate-free even under concurrent requests
    await User.updateOne(
      { _id: req.user._id },
      { $addToSet: { following: userToFollow._id } }
    );
    await User.updateOne(
      { _id: userToFollow._id },
      { $addToSet: { followers: req.user._id } }
    );

    await notify({
      recipient: userToFollow._id,
      sender: req.user._id,
      type: "follow",
    });

    res.json({ message: "User followed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const unfollowUser = async (req, res) => {
  try {
    const userToUnfollow = await User.findById(req.params.id);

    if (!userToUnfollow) {
      return res.status(404).json({ message: "User not found" });
    }

    await User.updateOne(
      { _id: req.user._id },
      { $pull: { following: userToUnfollow._id } }
    );
    await User.updateOne(
      { _id: userToUnfollow._id },
      { $pull: { followers: req.user._id } }
    );

    res.json({ message: "User unfollowed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ======================
// GET ALL USERS
// ======================

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ isActive: true }).select("username bio followers");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProfile,
  getUserProfile,
  updateProfile,
  followUser,
  unfollowUser,
  getAllUsers,
};
