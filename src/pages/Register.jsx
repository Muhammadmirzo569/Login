import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    console.log("Register →", formData);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Create Account</h1>
        <p className="sub-text">Join Bro Group now</p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input type="text" name="name" placeholder="Your name" onChange={handleChange} />

          <label>Email</label>
          <input type="email" name="email" placeholder="example@gmail.com" onChange={handleChange} />

          <label>Password</label>
          <input type="password" name="password" placeholder="••••••••" onChange={handleChange} />

          <label>Confirm Password</label>
          <input type="password" name="confirmPassword" placeholder="••••••••" onChange={handleChange} />

          <button type="submit" className="btn">Create Account</button>
        </form>

        <p className="switch-text">
          Already have an account? <Link to="/">Login here</Link>
        </p>
      </div>
    </div>
  );
}
