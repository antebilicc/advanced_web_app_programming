import { useEffect, useState } from "react";
import { getCategories, getCars } from "./api.js";

const categoryIcons = {
    personal: "🚗",
    sport: "🏎️",
    commercial: "🚐",
    truck: "🚛"
};

function App() {
    const [categories, setCategories] = useState([]);
    const [cars, setCars] = useState([]);

    const [selectedCategoryId, setSelectedCategoryId] = useState("");
    const [selectedCarId, setSelectedCarId] = useState("");

    const [isLoadingCategories, setIsLoadingCategories] = useState(true);
    const [isLoadingCars, setIsLoadingCars] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadCategories() {
            try {
                setIsLoadingCategories(true);
                setError("");

                const data = await getCategories();
                setCategories(data);

                if (data.length > 0) {
                    setSelectedCategoryId(String(data[0].id));
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoadingCategories(false);
            }
        }

        loadCategories();
    }, []);

    useEffect(() => {
        if (!selectedCategoryId) {
            setCars([]);
            setSelectedCarId("");
            return;
        }

        let isActive = true;

        async function loadCars() {
            try {
                setIsLoadingCars(true);
                setError("");
                setCars([]);
                setSelectedCarId("");

                const data = await getCars(selectedCategoryId);

                if (isActive) {
                    setCars(data);

                    if (data.length > 0) {
                        setSelectedCarId(String(data[0].id));
                    }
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
    }, [selectedCategoryId]);

    const selectedCar = cars.find(
        (car) => String(car.id) === selectedCarId
    );

    const selectedCategory = categories.find(
        (category) => String(category.id) === selectedCategoryId
    );

    function handleCategoryChange(event) {
        setSelectedCategoryId(event.target.value);
    }

    function handleCarChange(event) {
        setSelectedCarId(event.target.value);
    }

    return (
        <main className="app">
            <div className="container">
                <header className= "header">
                    <h1>Vehicle Filter</h1>
                </header>
                <section className="panel">

                    <div className="form-group">
                        <label htmlFor="category-select">Vehicle category</label>
                        <select
                            id="category-select"
                            value={selectedCategoryId}
                            onChange={handleCategoryChange}
                            disabled={isLoadingCategories || categories.length === 0}
                        >
                            {categories.length === 0 && (
                                <option value="">
                                    {isLoadingCategories ? "Loading categories..." : "No categories available"}
                                </option>
                            )}

                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name.charAt(0).toUpperCase() + category.name.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="car-select">Vehicle</label>
                        <select
                            id="car-select"
                            value={selectedCarId}
                            onChange={handleCarChange}
                            disabled={isLoadingCars || cars.length === 0}
                        >
                            {cars.length === 0 && (
                                <option value="">
                                    {isLoadingCars ? "Loading vehicles..." : "No vehicles available"}
                                </option>
                            )}

                            {cars.map((car) => (
                                <option key={car.id} value={car.id}>
                                    {car.brand} {car.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {error && <p className="message error-message">{error}</p>}
                </section>

                <section className="panel">
                    <h2>Selected Vehicle</h2>
                    {selectedCar ? (
                        <div className="car-details">
                            <div className="car-icon" aria-hidden="true">
                                {categoryIcons[selectedCategory?.name.toLowerCase()] ?? "🚘"}
                            </div>
                            <div>
                                <h3>{selectedCar.brand} {selectedCar.name}</h3>
                                <p>Category: {selectedCategory?.name ?? "-"}</p>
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
