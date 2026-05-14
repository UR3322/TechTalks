import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={navStyles}>
      <div className="logo">
        <Link to="/" style={logoStyle}>TechTalks</Link>
      </div>
      <div className="links" style={linkContainerStyle}>
        {/* Only one Home link here, visible to everyone */}
        <Link to="/" style={navLinkStyle}>Home</Link>
        
        {user ? (
          <>
            <Link to="/feed" style={navLinkStyle}>My Feed</Link>
            <Link to="/create-post" style={navLinkStyle}>Create Post</Link>
            <Link to="/profile" style={navLinkStyle}>My Profile</Link>
            {user.role === 'admin' && <Link to="/admin" style={navLinkStyle}>Admin</Link>}
            <button onClick={handleLogout} style={logoutBtn}>
              Logout ({user.username})
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={navLinkStyle}>Login</Link>
            <Link to="/register" style={navLinkStyle}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

// --- Styles ---
const navStyles = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "1rem 2rem",
  background: "#111827",
  color: "#fff",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  position: "sticky",
  top: 0,
  zIndex: 1000,
};

const logoStyle = {
  fontWeight: "bold",
  fontSize: "1.5rem",
  color: "white",
  textDecoration: "none",
};

const linkContainerStyle = {
  display: "flex",
  gap: "20px",
  alignItems: "center",
  fontWeight: "500",
};

const navLinkStyle = {
  color: "white",
  textDecoration: "none",
};

const logoutBtn = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "8px 14px",
  cursor: "pointer",
  borderRadius: "6px",
  fontWeight: "bold",
  marginLeft: "10px"
};

export default Navbar;