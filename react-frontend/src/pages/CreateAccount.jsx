
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import "./Login.css";

function CreateAccount() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  async function handleRegister(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!username.trim() || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:8080/api/users/register",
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
        setError(message || "Could not create account.");
        return;
      }

      setSuccess("Account created successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      setError("Could not connect to the server. Please try again.");
    }
  }

  return (
    <section className="login-page">
      <div className="login-card">

        <h1>Create Account</h1>

        <p>Create an account to start tracking your moods.</p>

        <form onSubmit={handleRegister}>

          <label htmlFor="new-username">Username</label>
          <input
            id="new-username"
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Choose a username"
          />

          <label htmlFor="new-password">Password</label>
          <input
            id="new-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Create a password"
          />

          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            id="confirm-password"
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Enter your password again"
          />

          {error && <p className="form-error">{error}</p>}

          {success && <p>{success}</p>}

          <button type="submit">Create Account</button>

        </form>

        <p>
          Already have an account? <Link to="/login">Log in</Link>
        </p>

      </div>
    </section>
  );
}

export default CreateAccount;
