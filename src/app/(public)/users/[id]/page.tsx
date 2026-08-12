import type { FC } from "react";
import type { IUser } from "../../../../models/IUser.ts";

type Props = {
    params: {
        id: string;
    };
};

const UserPage: FC<Props> = async ({ params }) => {

    const { id } = await params;

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    );

    const user: IUser = await response.json();

    return (
        <div>
            <h1>{user.name}</h1>

            <p>Username: {user.username}</p>

            <p>Email: {user.email}</p>

            <p>Phone: {user.phone}</p>

            <p>Website: {user.website}</p>
        </div>
    );
};

export default UserPage;