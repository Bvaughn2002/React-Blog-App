import { useEffect, useState, useContext } from "react";
import { Link, useParams } from "react-router";
import CommentForm from "../components/CommentForm";
import { AuthContext } from "../context/AuthContext";

const API_URL = "https://jsonplaceholder.typicode.com";

export default function IndividualPostPage({
    onAddComment,
    commentsByPost,
}) {

    const { postId } = useParams();

    const {isAuthenticated} = useContext(AuthContext);
    
    const [post, setPost] = useState(null);
    const [user, setUser] = useState(null);
    const [apiComments, setApiComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [loadedPostID, setLoadedPostID] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadPost() {
            setLoading(true);
            setError("");
            setPost(null);
            setUser(null);
            setApiComments([]);
            try {
                const postResponse = await fetch(`${API_URL}/posts/${postId}`, { signal: controller.signal });

                if (postResponse.status === 404) {
                    throw new Error("Post not found");
                }

                if (!postResponse.ok) {
                    throw new Error("Failed to fetch post");
                }

                const postData = await postResponse.json();
                
                const [userResponse, commentsResponse] = await Promise.all([
                    fetch(`${API_URL}/users/${postData.userId}`, 
                        { signal: controller.signal }),
                    fetch(`${API_URL}/posts/${postId}/comments`, 
                        { signal: controller.signal })
                ]);

                if (!userResponse.ok) {
                    throw new Error("Failed to fetch user");
                }

                if (!commentsResponse.ok) {
                    throw new Error("Failed to fetch comments");
                }

                const [userData, commentsData] = await Promise.all([
                    userResponse.json(),
                    commentsResponse.json()
                ]);

                if (!controller.signal.aborted) {
                setPost(postData);
                setUser(userData);
                setApiComments(commentsData);
                setLoadedPostID(postId);
            }

            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoadedPostID(postId);
                    setLoading(false);
                }
            }
        }

        loadPost();

        return () => controller.abort();
    }, [postId]);

    if (loading || loadedPostID !== postId) {
        return <p role="status">Loading...</p>;
    }

    if (error) {
        return (
            <section className="card">
                <p role="alert">{error}</p>
                <Link to="/">Go back to all posts</Link>
            </section>
        );
    }

    if (!post || !user) {
        return (
            <section className="card">
                <p role="alert">Post not found</p>
                <Link to="/">Go back to all posts</Link>
            </section>
        );
    }

    const comments = [
        ...apiComments,
        ...(commentsByPost[postId] ?? []),
    ];

    return (
        <article className="card">
            <Link to="/">Go back to all posts</Link>

            <h1>{post.title}</h1>
            <p className="post-meta">
                By {user.name}.{" "}
                <time dateTime={post.date}>{post.date}</time>
            </p>

            <p>{post.body}</p>

            <section className="comments" aria-labelledby="comments-title">
                <h2 id="comments-title">Comments</h2>

                {isAuthenticated ? (
                <CommentForm
                    key={postId}
                    onAddComment={(comment) => onAddComment(postId, comment)}
                />
                ) : (
                    <p>
                        <Link to="/login">Log in</Link> to leave a comment.
                    </p>
                )}

                <div aria-live="polite">
                    {comments.length === 0 ? (
                        <p>No comments yet.</p>
                    ) : (
                        <ul className="comment-list">
                            {comments.map((comment, index) => (
                                <li key={index}>
                                    <p><strong>{comment.name}</strong></p>
                                    <p className="comment-body">{comment.body}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </section>
        </article>
    );
}