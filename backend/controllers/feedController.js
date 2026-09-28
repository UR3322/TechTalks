const Post = require("../models/Post");
const User = require("../models/User");

const getFeed = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const posts = await Post.find({
      author: { $in: user.following },
      isDisabled: false,
    })
      .populate("author", "username")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getFeed };
