const User = require("../models/User");
const Post = require("../models/Post");

// GET /api/admin/users
// Return all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// PATCH /api/admin/users/:id/toggle-status
// Enable or disable a user account
const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // Prevent an admin from disabling their own account
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        message: "You cannot disable your own account"
      });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.json({
      message: `User ${
        user.isActive ? "enabled" : "disabled"
      } successfully`,
      user
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET /api/admin/posts
// Return all posts with author information
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "username email")
      .sort({ createdAt: -1 });

    const formattedPosts = posts.map((post) => ({
      _id: post._id,
      title: post.title,
      author: post.author,
      createdAt: post.createdAt,
      averageRating: post.averageRating,
      commentsCount: post.comments.length,
      isDisabled: post.isDisabled
    }));

    res.json(formattedPosts);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET /api/admin/posts/:id
// Return complete details of a single post
const getPostDetails = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "username email")
      .populate({
        path: "comments",
        populate: {
          path: "author",
          select: "username email"
        }
      });

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// PATCH /api/admin/posts/:id/toggle-status
// Hide or unhide a post from regular users
const togglePostStatus = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    post.isDisabled = !post.isDisabled;
    await post.save();

    res.json({
      message: `Post ${
        post.isDisabled ? "disabled" : "enabled"
      } successfully`,
      post
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getAllUsers,
  toggleUserStatus,
  getAllPosts,
  getPostDetails,
  togglePostStatus
};