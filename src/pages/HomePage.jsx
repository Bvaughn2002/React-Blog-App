import { Link } from "react-router";

export default function HomePage() {
  return (
    <section className="card home-hero">
      <p className="home-eyebrow">Welcome to My Blog</p>

      <h1>A place for ideas and conversation.</h1>

      <p className="page-description">
        Explore posts, discover new perspectives, and log in to
        join the conversation.
      </p>

      <div className="home-actions">
        <Link className="button-link" to="/login">
          Login
        </Link>

        <Link className="button-link button-link-secondary" to="/posts">
          Explore Blog
        </Link>
      </div>
    </section>
  );
}