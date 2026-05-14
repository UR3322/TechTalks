const Post = require("../models/Post");

// Search posts by title, body, or tags
const searchPosts = async (req, res) => {
  try {
    const {
      q,
      category,
      author,
      sort = "newest",
      page = 1,
      limit = 10
    } = req.query;

    const query = {
      isDisabled: false
    };

    // Text search
    if (q) {
      query.$or = [
        { title: { $regex: q, $options: "i" } },
        { body: { $regex: q, $options: "i" } },
        { tags: { $regex: q, $options: "i" } }
      ];
    }

    // Additional filters
    if (category) {
      query.category = category;
    }

    if (author) {
      query.author = author;
    }

    // Sorting
    let sortOption = { createdAt: -1 };

    if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    }

    const posts = await Post.find(query)
      .populate("author", "username")
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Post.countDocuments(query);

    res.json({
      posts,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  searchPosts
};