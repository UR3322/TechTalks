import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const PostCard = ({ post, onDelete }) => {
  const { user } = useAuth();

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await API.delete(`/posts/${post._id}`);
        onDelete(post._id); // Refresh the list in the parent component
      } catch (err) {
        alert('Failed to delete post');
      }
    }
  };

  return (
    <div className="post-card" style={cardStyle}>
      <h3>{post.title}</h3>
      <p>{post.content}</p>

      {/* Only show these if the logged-in user is the author */}
      {user && user._id === post.author?._id && (
        <div style={{ marginTop: '10px' }}>
          <button
            onClick={() => (window.location.href = `/edit-post/${post._id}`)}
            style={editBtn}
          >
            Edit
          </button>
          <button onClick={handleDelete} style={deleteBtn}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

const cardStyle = {
  background: '#fff',
  padding: '20px',
  borderRadius: '12px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
  border: '1px solid #eee',
};

const editBtn = {
  padding: '6px 12px',
  background: '#10b981',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  marginRight: '10px',
};

const deleteBtn = {
  padding: '6px 12px',
  background: '#ef4444',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};

export default PostCard;

