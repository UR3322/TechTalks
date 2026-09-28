const Post = require("../models/Post");

// Search posts by title or content, with optional filters and pagination
const searchPosts = async (req, res) => {
  try {
    const {
      q,
      category,
      author,
      sort = "newest",
      page = 1,
      limit = 10,
    } = req.query;

    const query = { isDisabled: false };

    if (q) {
      const regex = { $regex: q.trim(), $options: "i" };
      query.$or = [{ title: regex }, { content: regex }];
    }

    if (category) {
      query.category = category;
    }

    if (author) {
      query.author = author;
    }

    const sortOption = sort === "oldest" ? { createdAt: 1 } : { createdAt: -1 };
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(50, Math.max(1, Number(limit) || 10));

    const [posts, total] = await Promise.all([
      Post.find(query)
        .populate("author", "username")
        .sort(sortOption)
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Post.countDocuments(query),
    ]);

    res.json({
      posts,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { searchPosts };
