import { useContext, useState } from "react";
import { Link, Route, Routes } from "react-router";
import LoginPage from "./pages/LoginPage";
import Navbar from "./components/Navbar";
import { ThemeContext } from "./context/ThemeContext";
import BlogPostsPage from "./pages/BlogPostsPage";
import HomePage from "./pages/HomePage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";
import ProtectedRoute from "./components/ProtectedRoute";

  const currentYear = new Date().getFullYear();

export default function App() {
  const { theme } = useContext(ThemeContext);
  const [commentsByPost, setCommentsByPost] = useState({});

  async function addComment(postId, comment) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        postId: Number(postId),
        name: comment.name,
        body: comment.text,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to add comment");
    }

    const savedComment = await response.json();

    const newComment = {
      ...savedComment,
      id: crypto.randomUUID(),
    };

    setCommentsByPost((currentComments) => ({
      ...currentComments,
      [postId]: [
        ...(currentComments[postId] ?? []),
        newComment,
      ],
    }));
  }

  return (
    <div className="app" data-theme={theme}>
      <Navbar />

      <main className="page-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />

          <Route path="/posts" 
          element={
            <ProtectedRoute>
                <BlogPostsPage />
              </ProtectedRoute>
            } 
            />

          <Route path="/" element={<BlogPostsPage />} />

          <Route
            path="/posts/:postId"
            element={
              <IndividualPostPage
                commentsByPost={commentsByPost}
                onAddComment={addComment}
              />
            }
          />

          <Route path="/contact" element={<ContactPage />} />

          <Route
            path="*"
            element={
              <section className="card">
                <h1>Page not found</h1>
                <Link to="/">Return home</Link>
              </section>
            }
          />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>&copy; {currentYear} My Blog</p>
      </footer>
    </div>
  );
}