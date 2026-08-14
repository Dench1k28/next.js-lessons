import { carService } from "../../src/services/car.service";

const CarsPage = async () => {

    const cars = await carService.getAllCars();

    return (
        <div>
            <h1>Cars</h1>

            {cars.map((car) => (
                <div key={car.id}>
                    <p>Brand: {car.brand}</p>
                    <p>Price: {car.price}</p>
                    <p>Year: {car.year}</p>
                    <hr/>
                </div>
            ))}
        </div>
    );
};

export default CarsPage;