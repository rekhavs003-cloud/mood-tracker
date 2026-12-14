
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleLogin(event) {
    event.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password.");
      return;
    }

    setError("");

    onLogin(username.trim());

    navigate("/home");
  }

  return (
      <section className="login-page">

        <div className="login-card">

          <h1>Mood Tracker</h1>

          <p>
            Log in to continue to your mood journal.
          </p>

          <form onSubmit={handleLogin}>

            <label htmlFor="username">
              Username
            </label>

            <input
                id="username"
                type="text"
                value={username}
                onChange={(event) =>
                    setUsername(event.target.value)
                }
                placeholder="Enter your username"
            />

            <label htmlFor="password">
              Password
            </label>

            <input
                id="password"
                type="password"
                value={password}
                onChange={(event) =>
                    setPassword(event.target.value)
                }
                placeholder="Enter your password"
            />

            {error && (
                <p className="form-error">
                  {error}
                </p>
            )}

            <button type="submit">
              Log In
            </button>

          </form>

          <p>
            Don't have an account?{" "}
            <Link to="/register">Create Account</Link>
          </p>

        </div>

      </section>
  );
}

export default Login;
