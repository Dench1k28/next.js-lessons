import type { FC } from "react";
import type { IPost } from "../../../../models/IPost.ts";

type Props = {
    params: {
        id: string;
    };
};

const PostPage: FC<Props> = async ({ params }) => {

    const { id } = await params;

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
    );

    const post: IPost = await response.json();

    return (
        <div>
            <h1>{post.title}</h1>

            <p>{post.body}</p>

            <p>User ID: {post.userId}</p>
        </div>
    );
};

export default PostPage;

