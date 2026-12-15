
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

        {/* Left botanical flower decoration */}
        <div className="login-botanical login-botanical-left" aria-hidden="true">
          <svg viewBox="0 0 300 400">
            <path
                d="M15 365 Q95 260 130 155 Q155 85 230 30"
                fill="none"
                stroke="#718b39"
                strokeWidth="3"
            />

            <path
                d="M95 270 Q35 235 38 180 Q92 192 95 270Z"
                fill="#91a94e"
                stroke="#617b35"
                strokeWidth="1.5"
            />

            <path
                d="M125 205 Q185 190 195 135 Q143 145 125 205Z"
                fill="#a4b75e"
                stroke="#617b35"
                strokeWidth="1.5"
            />

            <path
                d="M165 115 Q115 90 125 45 Q171 57 165 115Z"
                fill="#9eaf4c"
                stroke="#617b35"
                strokeWidth="1.5"
            />

            <path
                d="M60 320 Q15 290 20 250 Q65 266 60 320Z"
                fill="#a4b75e"
                stroke="#617b35"
                strokeWidth="1.5"
            />

            <g transform="translate(220 90)">
              <ellipse rx="18" ry="35" fill="#f7c65d" transform="translate(0 -24)" />
              <ellipse rx="18" ry="35" fill="#f7c65d" transform="rotate(60) translate(0 -24)" />
              <ellipse rx="18" ry="35" fill="#f7c65d" transform="rotate(120) translate(0 -24)" />
              <ellipse rx="18" ry="35" fill="#f7c65d" transform="rotate(180) translate(0 -24)" />
              <ellipse rx="18" ry="35" fill="#f7c65d" transform="rotate(240) translate(0 -24)" />
              <ellipse rx="18" ry="35" fill="#f7c65d" transform="rotate(300) translate(0 -24)" />
              <circle r="15" fill="#d98a25" />
            </g>
          </svg>
        </div>

        {/* Right botanical leaves */}
        <div className="login-botanical login-botanical-right" aria-hidden="true">
          <svg viewBox="0 0 250 300">
            <path
                d="M15 15 Q100 90 230 280"
                fill="none"
                stroke="#718b39"
                strokeWidth="3"
            />

            <path
                d="M90 95 Q35 80 38 35 Q88 48 90 95Z"
                fill="#91a94e"
                stroke="#617b35"
                strokeWidth="1.5"
            />

            <path
                d="M130 145 Q185 125 190 80 Q145 90 130 145Z"
                fill="#a4b75e"
                stroke="#617b35"
                strokeWidth="1.5"
            />

            <path
                d="M175 220 Q115 205 115 160 Q165 175 175 220Z"
                fill="#91a94e"
                stroke="#617b35"
                strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Login Card */}
        <div className="login-card">

          <h1>Mood Tracker</h1>

          <p className="login-subtitle">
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

          <p className="signup-text">
            Don't have an account?{" "}
            <Link to="/register">Create Account</Link>
          </p>

        </div>
      </section>
  );
}

export default Login;
