const API_BASE_URL = "https://6b11d1c8346a7b14ea747e73.mockapi.io";

export async function getCategories() {
    const response = await fetch(`${API_BASE_URL}/categories`);

    if (!response.ok) {
        throw new Error(`Failed to load categories (${response.status})`);
    }

    return response.json();
}

export async function getCars(categoryId) {
    const response = await fetch(
        `${API_BASE_URL}/categories/${categoryId}/cars`
    );

    if (!response.ok) {
        throw new Error(`Failed to load cars (${response.status})`);
    }

    return response.json();
}
