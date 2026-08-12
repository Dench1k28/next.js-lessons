import {FC} from "react";
type Props = {
    params:{id:string}
}

const UserPage:FC<Props>  = async ({params}) => {
    console.log(params);
    const {id} = await params;
    console.log();
    return (
        <div>
            User page content{id}
        </div>
    );
};

export default UserPage;