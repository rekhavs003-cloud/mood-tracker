
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleLogin(event) {
    event.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
          "http://localhost:8080/api/users/login",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              username: username.trim(),
              password: password
            })
          }
      );

      const message = await response.text();

      if (!response.ok) {
        setError(message || "Invalid username or password.");
        return;
      }

      onLogin(username.trim());
      navigate("/home");

    } catch (error) {
      setError("Could not connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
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
                onChange={(event) => setUsername(event.target.value)}
                placeholder="Enter your username"
            />

            <label htmlFor="password">
              Password
            </label>

            <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
            />

            {error && (
                <p className="form-error">
                  {error}
                </p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Log In"}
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
