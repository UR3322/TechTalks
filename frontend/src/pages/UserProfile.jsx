import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function UserProfile() {

  const { id } = useParams(); // ID of the user we are viewing
  const { user: currentUser } = useAuth();
  const [profileUser, setProfileUser] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data } = await API.get(`/users/profile/${id}`);
      setProfileUser(data);
      setIsFollowing(data.followers.includes(currentUser._id));
    };
    fetchProfile();
  }, [id, currentUser._id]);

  const toggleFollow = async () => {
    await API.post(`/users/${id}/follow`);
    setIsFollowing(!isFollowing);
  };

  if (!profileUser) return <p>Loading...</p>;

  return (
    <div className="profile-page">
      <h1>{profileUser.username}'s Profile</h1>
      <p>{profileUser.bio}</p>
      
      {/* Follow Button - Module 3 Requirement */}
      {currentUser._id !== id && (
        <button onClick={toggleFollow}>
          {isFollowing ? 'Unfollow' : 'Follow'}
        </button>
      )}
    </div>
  );
};