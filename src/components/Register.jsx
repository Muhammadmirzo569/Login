// import React, { useState } from "react";
// import "./Register.css";

// export default function Register() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ 
//       ...formData, 
//       [e.target.name]: e.target.value 
//     });
//   };

//   const handleRegister = (e) => {
//     e.preventDefault();
//     console.log("Register attempt:", formData);
//   };

//   return (
//     <div className="register-container">
//       <div className="register-box">
//         <h1>Join Bro Group</h1>
//         <p>Create your account to get started</p>

//         <form onSubmit={handleRegister}>
//           <label>Full Name</label>
//           <input
//             type="text"
//             name="name"
//             placeholder="Your name"
//             value={formData.name}
//             onChange={handleChange}
//           />

//           <label>Email</label>
//           <input
//             type="email"
//             name="email"
//             placeholder="your@email.com"
//             value={formData.email}
//             onChange={handleChange}
//           />

//           <label>Password</label>
//           <input
//             type="password"
//             name="password"
//             placeholder="••••••••"
//             value={formData.password}
//             onChange={handleChange}
//           />

//           <label>Confirm Password</label>
//           <input
//             type="password"
//             name="confirmPassword"
//             placeholder="••••••••"
//             value={formData.confirmPassword}
//             onChange={handleChange}
//           />

//           <button type="submit">Create Account</button>
//         </form>

//         <p className="login-link">
//           Already have an account? <a href="/login">Login here</a>
//         </p>
//       </div>
//     </div>
//   );
// }
