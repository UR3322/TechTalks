const express = require('express');
const dotenv = require("dotenv");
const cors = require('cors');
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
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
const PORT = process.env.PORT || 5005;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});