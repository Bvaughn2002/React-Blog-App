import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { NavLink } from "react-router";
import { posts } from "../data/posts";

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className={"site-header"}>
        <div className="header-inner">
            <p className="brand">My Blog</p>

            <nav aria-label="Main navigation">
                <NavLink to="/" end>Blog Posts
                </NavLink>

                {posts.map((post) => (
                    <NavLink key={post.id} to={`/posts/${post.id}`}>
                        {post.title}
                    </NavLink>
                ))}

                <NavLink to="/contact">Contact</NavLink>
                </nav>

                <button
                type="button"
                onClick={toggleTheme}
                aria-pressed={theme === "dark"}
            >
                {theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
                </button>
        </div>
    </header>
  );
}