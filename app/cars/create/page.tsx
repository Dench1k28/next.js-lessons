"use client";

import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { carValidator } from "../../../src/lib/carValidator";
import type { ICar } from "../../../src/models/ICar";

export default function CreateCarPage() {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<ICar>({
        resolver: joiResolver(carValidator)
    });

    const onSubmit = async (data: ICar) => {

        const response = await fetch("/api/cars", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const json = await response.json();

        console.log(json);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>

            <div>
                <input
                    type="text"
                    {...register("brand")}
                    placeholder="Brand"
                />

                {errors.brand && (
                    <p>{errors.brand.message}</p>
                )}
            </div>

            <div>
                <input
                    type="number"
                    {...register("price", { valueAsNumber: true })}
                    placeholder="Price"
                />

                {errors.price && (
                    <p>{errors.price.message}</p>
                )}
            </div>

            <div>
                <input
                    type="number"
                    {...register("year", { valueAsNumber: true })}
                    placeholder="Year"
                />

                {errors.year && (
                    <p>{errors.year.message}</p>
                )}
            </div>

            <button type="submit">
                Create car
            </button>

        </form>
    );
}