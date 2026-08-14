import { NextResponse } from "next/server";
import { carSchema } from "../../../src/lib/schema";
import { carService } from "../../../src/services/car.service";

export async function POST(req: Request) {

    const body = await req.json();

    const result = carSchema.safeParse(body);

    if (!result.success) {
        return NextResponse.json({
            errors: result.error.flatten()
        });
    }

    const car = await carService.createCar(result.data);

    return NextResponse.json({
        message: "Car created",
        data: car
    });
}