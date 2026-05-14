import { useState } from "react";
import { useNavigate } from "react-router-dom";
// Ensure this path matches your fixed axios file
import API from "../api/axios"; 

const CreatePost = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/posts", {
        title,
        content,
        category,
      });

      alert("Post created successfully!");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to create post");
    }
  };

  return (
    /* REMOVED <Navbar /> FROM HERE */
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2>Create New Post</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Post title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={inputStyle}
            required
          />

          <textarea
            placeholder="Write your blog content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={textareaStyle}
            required
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            Publish Post
          </button>
        </form>
      </div>
    </div>
  );
};

// ... keep your styles exactly as they are below ...
const containerStyle = {
  display: "flex",
  justifyContent: "center",
  padding: "40px 20px", // Added some padding for mobile safety
};

const cardStyle = {
  width: "100%",
  maxWidth: "600px",
  background: "#fff",
  padding: "30px",
  borderRadius: "10px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  boxSizing: "border-box", // Prevents input from overflowing
};

const textareaStyle = {
  width: "100%",
  height: "200px",
  padding: "12px",
  marginTop: "15px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  resize: "none",
  boxSizing: "border-box",
};

const buttonStyle = {
  marginTop: "20px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "12px 20px",
  borderRadius: "6px",
  cursor: "pointer",
  width: "100%", // Full width button looks better on this form
  fontWeight: "bold"
};

export default CreatePost;