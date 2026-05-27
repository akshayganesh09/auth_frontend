import { useState } from "react";
import "./login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    console.log("Clicked", email, password);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Sign in</h1>

        <input
          className="login-input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="login-input"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="login-actions">
          <button className="btn-primary" onClick={handleLogin}>
            Login
          </button>
          <button className="btn-ghost" type="button">
            Forgot?
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
