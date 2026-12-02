import {useState, useEffect} from "react";
import { Link } from "react-router";

export default function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function loadPosts() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          { signal: controller.signal }
        );

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }
      const data = await response.json();
      
      if (!controller.signal.aborted) {
        setPosts(data);
      }
    }
    catch (err) {
      if (!controller.signal.aborted) {
        setError(err.message || "Error fetching posts");
      }
    }
    finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }

  loadPosts();
  
  return () => controller.abort();
  }, []);

  if (loading) {
  return <p role="status">Loading blog posts...</p>;
}

if (error) {
  return (
    <section className="card">
      <p role="alert">{error}</p>
    </section>
  );
}

  return (
    <section>
        <h1>Blog Posts</h1>

        <div className="post-list">
          {posts.map((post) => (
            <article className="card" key={post.id}>
                <h2>
                    <Link to={`/posts/${post.id}`}>{post.title}</Link>
                </h2>
                <p>{post.body.slice(0, 120)}...</p>
                <Link to={`/posts/${post.id}`}>Read The Full Post</Link>
            </article>
          ))}
        </div>
    </section>
  );
}