import { useState } from "react";
import { initialComments } from "../../data/blog";

export function Comments() {
    const [comments, setComments] = useState(initialComments);
    const [commentText, setCommentText] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        
        const trimmedText = commentText.trim();

        if (!trimmedText) {
            return;
        }

        const newComment = {
            id: crypto.randomUUID(),
            text: trimmedText,
        };

        setComments((currentComments) => [...currentComments, newComment]);
        setCommentText("");
    }

    return (
        <section className="comments" aria-labelledby="comments-title">
            <h3 id="comments-title">Comments</h3>

            <form onSubmit={handleSubmit}>
                <label htmlFor="comment"> Add a comment</label>

            <textarea
                id="comment"
                value={commentText}
                onChange={(event) => setCommentText(event.target.value)}
                placeholder="Write your comment here..."
                rows={4}
                maxLength={1000}
                required
            />

            <button className="submit-button" type="submit" disabled={!commentText.trim()}>
                Submit
            </button>
            </form>

            <h4>Existing Comments:</h4>
            <ul className="comments-list" aria-live="polite">
                {comments.map((comment) => (
                    <li key={comment.id}>{comment.text}</li>
                ))}
            </ul>
        </section>
    );
}
