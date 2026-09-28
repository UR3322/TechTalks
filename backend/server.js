const express = require('express');
const dotenv = require("dotenv");
const cors = require('cors');
const connectDB = require("./config/db");

dotenv.config();

if (!process.env.JWT_SECRET) {
  console.warn("WARNING: JWT_SECRET is not set. Auth tokens will not be verifiable across restarts.");
}

connectDB();

const app = express();

// Restrict cross-origin access when CLIENT_URL is set; allow all otherwise (dev)
const corsOptions = process.env.CLIENT_URL
  ? { origin: process.env.CLIENT_URL.split(",").map((s) => s.trim()) }
  : {};
app.use(cors(corsOptions));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("TechTalks API is running...");
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/posts", require("./routes/postRoutes"));
app.use('/api/feed', require('./routes/feedRoutes'));
app.use("/api/search", require("./routes/searchRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use('/api/notifications', require('./routes/notificationRoutes'));

// 404 for unknown API routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 5005;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
