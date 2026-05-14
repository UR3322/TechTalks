import { useEffect, useState } from "react";
import API from "../api";

function Profile() {
  const [user, setUser] = useState(null);

  const fetchProfile = async () => {
    try {
      const { data } = await API.get("/users/profile");
      setUser(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <>
      

      <div className="container page">
        <div className="card">
          <h2>My Profile</h2>

          {user && (
            <>
              <p><b>Username:</b> {user.username}</p>
              <br />

              <p><b>Email:</b> {user.email}</p>
              <br />

              <p><b>Bio:</b> {user.bio}</p>
              <br />

              <p><b>Role:</b> {user.role}</p>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Profile;