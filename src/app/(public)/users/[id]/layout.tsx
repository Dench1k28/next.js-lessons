import type { Metadata } from 'next';
import React from "react";
/*export const metadata: Metadata = {
    title: 'UserLayout metadata'
}*/


export const generateMetadata = async({params}:{params:{id:string}}):Promise<Metadata> =>{
    let {id} = await params;


    return {
        title: 'User page title' + id,
    }
}


type Props = {children: React.ReactNode}
const UserLayout = ({children}: Props) => {
    return(
        <div>
            <hr/>
            about layout
            {children}
            <hr/>
        </div>
    );
};
export default UserLayout;