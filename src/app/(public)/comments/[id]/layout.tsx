import type { Metadata } from 'next';
import React from "react";

export const generateMetadata = async({params}:{params:{id:string}}):Promise<Metadata> =>{
    let {id} = await params;

    return {
        title: 'Comment page title' + id,
    }
}

type Props = {children: React.ReactNode}

const CommentLayout = ({children}: Props) => {
    return(
        <div>
            <hr/>
            comment layout
            {children}
            <hr/>
        </div>
    );
};

export default CommentLayout;