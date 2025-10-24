// import React, { useState } from "react";
// import "./Login.css";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();
//     console.log("Login attempt:", { email, password });
//   };

//   return (
//     <div className="login-container">
//       <div className="login-box">
//         <h1>Login</h1>
//         <p>Welcome back to Bro Group</p>

//         <form onSubmit={handleLogin}>
//           <label>Email</label>
//           <input
//             type="email"
//             placeholder="your@email.com"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <label>Password</label>
//           <input
//             type="password"
//             placeholder="••••••••"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <button type="submit">Login</button>
//         </form>

//         <p className="register-text">
//           Don't have an account? <a href="/register">Register here</a>
//         </p>
//       </div>
//     </div>
//   );
// }
