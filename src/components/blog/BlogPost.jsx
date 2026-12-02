import {useState} from "react";
import { Comments } from "./Comments";

export default function BlogPost ({ post }){
    const [liked, setLiked] = useState(false);

    return (
        <article className="blog-card">
            <h2>{post.title}</h2>
            <p className="post-content">{post.content}</p>

            <div className="post-details">
                <p>
                    <strong>Author:</strong> {post.author}
                </p>

                <p>
                    <strong>Date:</strong> {" "}
                    <time dateTime={post.date}>{post.date}</time>
                </p>
            </div>

            <button className="like-button" type="button" aria-pressed={liked} onClick={() => setLiked(currentLiked => !currentLiked)}>
                <span aria-hidden="true">{liked ? "❤️" : "🤍"}</span>{" "}
                {liked ? "Liked" : "Like"} · {liked ? 1 : 0}
            </button>

            <Comments />
        </article>
    );
}
