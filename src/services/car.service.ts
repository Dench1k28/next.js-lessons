import type { ICar } from "../models/ICar";
import type { CarFormData } from "../lib/schema";

const baseUrl = "http://bigbird.space/carsAPI/v1";

export const carService = {

    getAllCars: async (): Promise<ICar[]> => {
        const response = await fetch(`${baseUrl}/cars`);

        return await response.json();
    },

    createCar: async (car: CarFormData): Promise<ICar> => {
        const response = await fetch(`${baseUrl}/cars`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(car)
        });

        return await response.json();
    }

};