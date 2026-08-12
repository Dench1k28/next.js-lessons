import Link from "next/link";
import type { IUser } from "../../../models/IUser";

const UsersPage = async () => {

    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    const users: IUser[] = await response.json();

    return (
        <div>
            <h1>Users</h1>

            {users.map((user) => (
                <div key={user.id}>
                    <Link href={`/users/${user.id}`}>
                        {user.name}
                    </Link>
                </div>
            ))}
        </div>
    );
};

export default UsersPage;