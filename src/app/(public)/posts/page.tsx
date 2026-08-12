import Link from "next/link";
import type { IPost } from "../../../models/IPost.ts";

const PostsPage = async () => {

    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    const posts: IPost[] = await response.json();

    return (
        <div>
            <h1>Posts</h1>

            {posts.map((post) => (
                <div key={post.id}>
                    <Link href={`/posts/${post.id}`}>
                        {post.title}
                    </Link>
                </div>
            ))}
        </div>
    );
};

export default PostsPage;