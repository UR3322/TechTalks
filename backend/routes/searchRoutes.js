const express = require("express");
const { searchPosts } = require("../controllers/searchController");

const router = express.Router();

// GET /api/search?q=javascript
router.get("/", searchPosts);

module.exports = router;