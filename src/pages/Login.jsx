import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // ⬅️ qo‘shildi
import "../index.css";

export default function Login() {
  const navigate = useNavigate(); // ⬅️ ishlatamiz
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login →", formData);

    // ✅ Login muvaffaqiyatli bo‘lganda Dashboard sahifasiga o‘tamiz:
    navigate("/dashboard"); 
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Login</h1>
        <p className="sub-text">Welcome back to Bro Group</p>

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input type="email" name="email" placeholder="example@gmail.com" onChange={handleChange} />

          <label>Password</label>
          <input type="password" name="password" placeholder="••••••••" onChange={handleChange} />

          <button type="submit" className="btn">Login</button>
        </form>

        <p className="switch-text">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}
