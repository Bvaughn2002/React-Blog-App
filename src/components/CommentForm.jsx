import { useState } from "react";

export default function CommentForm({ onAddComment }) {
    const [name, setName] = useState("");
    const [text, setText] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();
        
        const trimmedName = name.trim();
        const trimmedComment = text.trim();

        if (!trimmedName || !trimmedComment) {
            setError("Name and comment are required");
            return;
        }

        setSubmitting(true);
        try {
            await onAddComment({ name: trimmedName, text: trimmedComment });
            setName("");
            setText("");
            setError("");
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="form">
            <div>
                <label htmlFor="comment-name">
                    Name:
                    <input
                        id="comment-name"
                        name="name"
                        autoComplete="name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        maxLength={80}
                        required
                    />
                </label>
            </div>
            <div>
                <label htmlFor="comment-text">Comment:
                    <textarea
                        id="comment-text"
                        name="comment"
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                        rows={4}
                        maxLength={2000}
                        required
                    />
                </label>
            </div>
            <button 
            type="submit"
            disabled={!name.trim() || !text.trim() || submitting}
            aria-invalid={!!error}
            >
                Add Comment
                </button>
            {error && <p role="alert">{error}</p>}
        </form>
    );
}