import Link from "next/link";
import React from "react";

type Props = {
    children: React.ReactNode;
};

const CarsLayout = ({ children }: Props) => {
    return (
        <div>

            <div>
                <Link href="/cars">Cars</Link>
                {" | "}
                <Link href="/cars/create">Create car</Link>
            </div>

            <hr/>

            {children}

        </div>
    );
};

export default CarsLayout;