const API_BASE_URL = "https://6b11d1c8346a7b14ea747e73.mockapi.io";

export async function getCategories() {
    const response = await fetch(`${API_BASE_URL}/categories`);

    if (!response.ok) {
        throw new Error("Failed to load categories");
    }

    return response.json();
}

export async function getCars(categoryId) {
    const response = await fetch(
        `${API_BASE_URL}/categories/${categoryId}/cars`
    );

    if (!response.ok) {
        throw new Error("Failed to load vehicles");
    }

    return response.json();
}

export async function getCar(categoryId, carId) {
    const response = await fetch(
        `${API_BASE_URL}/categories/${categoryId}/cars/${carId}`
    );

    if (!response.ok) {
        throw new Error("Failed to load vehicle details");
    }

    return response.json();
}

export async function getAllCars() {
    const categories = await getCategories();

    const requests = categories.map(async (category) => {
        const cars = await getCars(category.id);

        return cars.map((car) => ({
            ...car,
            categoryId: category.id,
            categoryName: category.name
        }));
    });

    const results = await Promise.all(requests);

    return results.flat();
}
