import React, { useState } from "react";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("authUser"));

    if (
      savedUser &&
      savedUser.email === email &&
      savedUser.password === password
    ) {
      setUser(savedUser.email);
    } else {
      alert("Invalid credentials");
    }
  };

  const handleSignup = () => {
    if (email && password) {
      localStorage.setItem(
        "authUser",
        JSON.stringify({ email, password })
      );
      alert("Signup successful! Now login.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h1>💰 Expense Tracker</h1>
        <p>Login or Signup</p>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        <button className="signup" onClick={handleSignup}>
          Signup
        </button>

      </div>
    </div>
  );
}

export default Login;