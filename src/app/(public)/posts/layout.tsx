import type { Metadata } from 'next';
import React from "react";

export const metadata: Metadata = {
    title: 'PostsLayout metadata'
}

type Props = {children: React.ReactNode}

const PostsLayout = ({children}: Props) => {
    return(
        <div>
            <hr/>
            posts layout
            {children}
            <hr/>
        </div>
    );
};

export default PostsLayout;