import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login: authLogin } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const { data } = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", data.token);
      // Make AuthContext.user available immediately
      const freshUser = await authLogin(email, password);
      if (freshUser) {
        // Stay in authenticated area
        navigate('/feed');
        return;
      }

      // Redirect to the authenticated user's area
      // (protected routes are handled by PrivateRoute).
      // (both My Feed and My Profile are protected routes)
      // Auth state is set in AuthContext.login() (uses a fresh token), but
      // this page currently doesn't call AuthContext.login().
      // So we just navigate to a protected route; PrivateRoute will verify
      // user via token on page reload.
      navigate('/feed');
    } catch (error) {
      console.error('Login error:', error);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="page">
      <div className="card auth-box">
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <p style={{ marginTop: "15px" }}>
          Don’t have an account?
          <Link to="/register"> Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;