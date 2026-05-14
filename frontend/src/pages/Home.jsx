import { useEffect, useState } from "react";
import API from "../api/axios"; 
import { useAuth } from "../context/AuthContext";

function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [commentInputs, setCommentInputs] = useState({}); // Stores text for each post's input
  const { user } = useAuth();

  const fetchPosts = async () => {
    try {
      const { data } = await API.get("/posts");
      setPosts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // --- LIKE LOGIC ---
  const handleLike = async (postId) => {
    try {
      const { data } = await API.post(`/posts/${postId}/like`);
      // Update only the specific post in the state
      setPosts(posts.map(p => p._id === postId ? data : p));
    } catch (err) {
      alert("Please login to like posts!");
    }
  };

  // --- COMMENT LOGIC ---
  const handleComment = async (e, postId) => {
    e.preventDefault();
    const text = commentInputs[postId];
    if (!text) return;

    try {
      const { data } = await API.post(`/posts/${postId}/comment`, { text });
      setPosts(posts.map(p => p._id === postId ? data : p));
      setCommentInputs({ ...commentInputs, [postId]: "" }); // Clear input
    } catch (err) {
      alert("Failed to add comment.");
    }
  };

  const handleDelete = async (postId) => {
    if (window.confirm("Do you really want to delete this post?")) {
      try {
        await API.delete(`/posts/${postId}`);
        setPosts(posts.filter((post) => post._id !== postId));
        alert("Post deleted successfully");
      } catch (error) {
        alert("Delete failed");
      }
    }
  };

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()) ||
    post.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container page" style={{ padding: "20px" }}>
      <div style={headerSection}>
        <h2>Latest Blogs</h2>
        <input
          type="text"
          placeholder="Search blogs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={searchStyles}
        />
      </div>

      {filteredPosts.length > 0 ? (
        filteredPosts.map((post) => (
          <div className="card" key={post._id} style={cardStyles}>
            <h3 className="post-title">{post.title}</h3>
            <p className="post-content">{post.content}</p>
            <small style={{ color: "#6b7280" }}>Category: {post.category}</small>

            {/* LIKE & COMMENT SUMMARY */}
            <div style={interactionRow}>
              <button onClick={() => handleLike(post._id)} style={likeBtnStyle}>
                {post.likes?.includes(user?._id) ? "❤️" : "🤍"} {post.likes?.length || 0}
              </button>
              <span style={{ fontSize: "0.9rem" }}>💬 {post.comments?.length || 0} Comments</span>
            </div>

            {/* DISPLAY COMMENTS */}
            <div style={commentListStyle}>
              {post.comments?.map((c, i) => (
                <div key={i} style={singleCommentStyle}>
                  <strong>{c.username}:</strong> {c.text}
                </div>
              ))}
            </div>

            {/* ADD COMMENT FORM */}
            {user && (
              <form onSubmit={(e) => handleComment(e, post._id)} style={{ marginTop: "10px" }}>
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={commentInputs[post._id] || ""}
                  onChange={(e) => setCommentInputs({ ...commentInputs, [post._id]: e.target.value })}
                  style={commentInputStyle}
                />
              </form>
            )}

            {/* AUTHOR ACTIONS */}
            {user && user._id === post.author?._id && (
              <div style={{ marginTop: "15px", display: "flex", gap: "10px", borderTop: "1px solid #eee", paddingTop: "10px" }}>
                <button onClick={() => window.location.href = `/edit-post/${post._id}`} style={editBtnStyle}>Edit</button>
                <button onClick={() => handleDelete(post._id)} style={deleteBtnStyle}>Delete</button>
              </div>
            )}
          </div>
        ))
      ) : (
        <p>No blogs found.</p>
      )}
    </div>
  );
}

// --- Additional Styles ---
const interactionRow = {
  display: "flex",
  gap: "20px",
  marginTop: "15px",
  alignItems: "center",
  paddingBottom: "10px",
  borderBottom: "1px solid #f3f4f6"
};

const likeBtnStyle = {
  background: "none",
  border: "none",
  cursor: "pointer",
  fontSize: "1.1rem"
};

const commentListStyle = {
  maxHeight: "150px",
  overflowY: "auto",
  marginTop: "10px",
  fontSize: "0.85rem"
};

const singleCommentStyle = {
  padding: "5px 0",
  borderBottom: "1px solid #fafafa"
};

const commentInputStyle = {
  width: "100%",
  padding: "8px 12px",
  borderRadius: "20px",
  border: "1px solid #e5e7eb",
  outline: "none",
  fontSize: "0.9rem"
};

const headerSection = { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", flexWrap: "wrap" };
const searchStyles = { padding: "10px 15px", borderRadius: "8px", border: "1px solid #ccc", width: "300px" };
const cardStyles = { background: "#fff", padding: "20px", borderRadius: "12px", marginBottom: "20px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)", border: "1px solid #eee" };
const editBtnStyle = { padding: "6px 12px", background: "#10b981", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" };
const deleteBtnStyle = { padding: "6px 12px", background: "#ef4444", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" };

export default Home;