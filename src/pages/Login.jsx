import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "../styles/Login.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "token",
        response.data.token
      );
      localStorage.setItem(
  "userEmail",
  email
);

      alert("Login Successful!");

      navigate("/dashboard");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );

    }
  };

  return (
    <div className="login-page">

      <div className="login-left">

        <div className="login-brand">
          CampusConnect
        </div>

        <h1>
          Welcome Back
        </h1>

        <p>
          Continue your learning journey and stay
          connected with your campus community.
        </p>

      </div>

      <div className="login-right">

        <div className="login-card">

          <h2>Login</h2>

          <form
            className="login-form"
            onSubmit={handleLogin}
          >

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <button
              type="submit"
              className="login-btn"
            >
              Login
            </button>

          </form>

          <p className="register-text">
            Don't have an account?

            <Link to="/register">
              <span> Register</span>
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;