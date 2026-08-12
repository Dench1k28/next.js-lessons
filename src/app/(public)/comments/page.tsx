import Link from "next/link";
import type { IComment } from "../../../models/IComment.ts";

const CommentsPage = async () => {

    const response = await fetch("https://jsonplaceholder.typicode.com/comments");

    const comments: IComment[] = await response.json();

    return (
        <div>
            <h1>Comments</h1>

            {comments.map((comment) => (
                <div key={comment.id}>
                    <Link href={`/comments/${comment.id}`}>
                        {comment.name}
                    </Link>
                </div>
            ))}
        </div>
    );
};

export default CommentsPage;