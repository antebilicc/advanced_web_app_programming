
import { useEffect, useState } from "react";
import { getCategories, getCars } from "./api.js";
import { useDropdown } from "./useDropdown.js";

const categoryIcons = {
    personal: "🚗",
    sports: "🏎️",
    commercial: "🚐",
    trucks: "🚛"
};

function App() {
    const [categories, setCategories] = useState([]);
    const [cars, setCars] = useState([]);

    const [isLoadingCategories, setIsLoadingCategories] = useState(true);
    const [isLoadingCars, setIsLoadingCars] = useState(false);
    const [error, setError] = useState("");

    const carDropdown = useDropdown(
        cars,
        "No vehicles available",
        null,
        (car) => `${car.brand} ${car.name}`,
        isLoadingCars,
        "car-select"
    );

    const categoryDropdown = useDropdown(
        categories,
        "No categories available",
        () => {
            setCars([]);
            carDropdown.setValue("");
            setError("");
        },
        (category) => category.name,
        isLoadingCategories,
        "category-select"
    );

    useEffect(() => {
        async function loadCategories() {
            try {
                setIsLoadingCategories(true);
                setError("");

                const data = await getCategories();
                setCategories(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoadingCategories(false);
            }
        }

        loadCategories();
    }, []);

    useEffect(() => {
        if (!categoryDropdown.value) {
            setCars([]);
            carDropdown.setValue("");
            return;
        }

        let isActive = true;

        async function loadCars() {
            try {
                setIsLoadingCars(true);
                setError("");
                setCars([]);

                const data = await getCars(categoryDropdown.value);

                if (isActive) {
                    setCars(data);
                }
            } catch (err) {
                if (isActive) {
                    setError(err.message);
                }
            } finally {
                if (isActive) {
                    setIsLoadingCars(false);
                }
            }
        }

        loadCars();

        return () => {
            isActive = false;
        };
    }, [categoryDropdown.value]);

    const selectedCar = cars.find(
        (car) => String(car.id) === carDropdown.value
    );

    const selectedCategory = categories.find(
        (category) => String(category.id) === categoryDropdown.value
    );

    return (
        <main className="app">
            <div className="container">
                <header className="header">
                    <h1>Vehicle Filter</h1>
                </header>

                <section className="panel">
                    <div className="form-group">
                        <label htmlFor="category-select">
                            Vehicle category
                        </label>

                        {categoryDropdown.select}
                    </div>

                    <div className="form-group">
                        <label htmlFor="car-select">
                            Vehicle
                        </label>

                        {carDropdown.select}
                    </div>

                    {isLoadingCategories && (
                        <p className="message">Loading categories...</p>
                    )}

                    {isLoadingCars && (
                        <p className="message">Loading vehicles...</p>
                    )}

                    {error && (
                        <p className="message error-message">{error}</p>
                    )}
                </section>

                <section className="panel">
                    <h2>Selected Vehicle</h2>

                    {selectedCar ? (
                        <div className="car-details">
                            <div className="car-icon" aria-hidden="true">
                                {categoryIcons[
                                    selectedCategory?.name.toLowerCase()
                                ] ?? "🚘"}
                            </div>

                            <div>
                                <h3>
                                    {selectedCar.brand} {selectedCar.name}
                                </h3>

                                <p>
                                    Category: {selectedCategory?.name ?? "-"}
                                </p>

                                <p>Brand: {selectedCar.brand}</p>
                                <p>Model: {selectedCar.name}</p>
                            </div>
                        </div>
                    ) : (
                        <p className="empty-message">
                            Select a category and vehicle to see its details.
                        </p>
                    )}
                </section>
            </div>
        </main>
    );
}

export default App;
