import { useEffect, useState } from 'react';
import API from '../api/axios';
import PostCard from '../components/PostCard';

const MyFeed = () => {
  // Always initialize with an empty array
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const { data } = await API.get('/posts/feed');
        // Handle cases where data might be an object containing the array
        setPosts(Array.isArray(data) ? data : data.posts || []);
      } catch (err) {
        console.error("Error fetching feed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeed();
  }, []);

  if (loading) return <div className="container">Loading your feed...</div>;

  return (
    <div className="container">
      {/* CRITICAL: Ensure <Navbar /> is NOT here. 
         It should only live in App.jsx.
      */}
      <h1>My Personalized Feed</h1>
      <div className="posts-list">
        {posts.length > 0 ? (
          posts.map(post => <PostCard key={post._id} post={post} />)
        ) : (
          <div className="no-posts">
            <p>Follow some tech bloggers to see their posts here!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyFeed;