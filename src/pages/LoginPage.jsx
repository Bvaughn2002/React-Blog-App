import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!username.trim() || !password) {
        setError("Username and password are required");
        return;
    }

    try {
        login(username.trim(), password);
        navigate("/posts", { replace: true });
    } catch (error) {
        setError(error.message);
    }
}

return (
  <section className="card login-card">
    <h1>Welcome back</h1>

    <p className="page-description">
      Log in to explore the blog and leave comments.
    </p>

    <form className="form" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          name="username"
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit">Login</button>
    </form>
  </section>
  );
}