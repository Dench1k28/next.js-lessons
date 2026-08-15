import { NextResponse } from "next/server";
import { carValidator } from "../../../src/lib/carValidator";
import { carService } from "../../../src/services/car.service";

export async function POST(req: Request) {

    const body = await req.json();

    const { error, value } = carValidator.validate(body);

    if (error) {
        return NextResponse.json({
            error: error.message
        });
    }

    const car = await carService.createCar(value);

    return NextResponse.json({
        message: "Car created",
        data: car
    });
}