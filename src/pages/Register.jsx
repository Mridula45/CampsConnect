import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Register.css";

function Register() {
    const navigate = useNavigate();
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const getPasswordStrength = () => {
  if (password.length < 6) {
    return {
      text: "Weak",
      color: "#e53935"
    };
  }

  if (password.length < 10) {
    return {
      text: "Medium",
      color: "#f9a825"
    };
  }

  return {
    text: "Strong",
    color: "#2e7d32"
  };
};
    const passwordsMatch =
    confirmPassword.length > 0 &&
    password === confirmPassword;
   const handleSubmit = async (e) => {
  e.preventDefault();

  if (!fullName || !email || !password || !confirmPassword) {
    alert("Please fill all fields");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/register",
      {
        name: fullName,
        email,
        password,
      }
    );

    alert("Registration Successful!");

    navigate("/login");
  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Registration failed"
    );
  }
};
    return (
    <>
      <Navbar />

      <div className="register-container">

        <div className="register-card">

          <h1>Create Account</h1>

          <p className="register-subtitle">
            Join CampusConnect today
          </p>

          <form
  className="register-form"
  onSubmit={handleSubmit}
>

            <input
  type="text"
  placeholder="Full Name"
  value={fullName}
  onChange={(e) => setFullName(e.target.value)}
/>
           <input
  type="email"
  placeholder="Email Address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
            <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
/>

            <div
        className="password-strength"
        style={{
        color: getPasswordStrength().color
  }}
>
         Strength: {getPasswordStrength().text}
</div>

            <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
/>
{confirmPassword.length > 0 && (
  <div
    style={{
      color: passwordsMatch ? "#2e7d32" : "#e53935",
      fontWeight: "600",
      fontSize: "0.9rem"
    }}
  >
    {passwordsMatch
      ? "✅ Passwords match"
      : "❌ Passwords do not match"}
  </div>
)}
            <button
              type="submit"
              className="register-btn-page"
            >
              Create Account
            </button>

          </form>
          <p className="login-link">
  Already have an account?

  <Link to="/login">
    <span> Login</span>
  </Link>
</p>

        </div>

      </div>
    </>
  );
}

export default Register;