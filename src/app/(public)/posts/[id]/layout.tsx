import type { Metadata } from "next";
import React from "react";

export const generateMetadata = async (
    { params }: { params: { id: string } }
): Promise<Metadata> => {

    const { id } = await params;

    return {
        title: "Post page title " + id,
    };
};

type Props = {
    children: React.ReactNode;
};

const PostLayout = ({ children }: Props) => {
    return (
        <div>
            <hr/>
            post layout
            {children}
            <hr/>
        </div>
    );
};

export default PostLayout;