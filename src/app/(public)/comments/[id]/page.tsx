import type { FC } from "react";
import type { IComment } from "../../../../models/IComment.ts";

type Props = {
    params: {
        id: string;
    };
};

const CommentPage: FC<Props> = async ({ params }) => {

    const { id } = await params;

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/comments/${id}`
    );

    const comment: IComment = await response.json();

    return (
        <div>
            <h1>{comment.name}</h1>

            <p>Email: {comment.email}</p>

            <p>{comment.body}</p>

            <p>Post ID: {comment.postId}</p>
        </div>
    );
};

export default CommentPage;