import { useEffect, useState } from "react";
import { Routes, Route, useParams } from "react-router-dom";

import { getCategories, getAllCars } from "./api.js";
import Filter from "./Filter.jsx";
import Results from "./Results.jsx";
import Details from "./Details.jsx";

function DetailsRoute() {
    const { productId } = useParams();

    return (
        <Details
            productId={productId}
        />
    );
}

function Home() {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);
                setError("");

                const [categoriesData, productsData] =
                    await Promise.all([
                        getCategories(),
                        getAllCars()
                    ]);

                setCategories(categoriesData);
                setProducts(productsData);
                setFilteredProducts(productsData);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    function handleFilter(filters) {
        const result = products.filter((product) => {
            let matchesCategory = true;
            let matchesBrand = true;

            if (filters.categoryId !== "") {
                matchesCategory =
                    String(product.categoryId) === filters.categoryId;
            }

            if (filters.brand !== "") {
                matchesBrand = product.brand === filters.brand;
            }

            return matchesCategory && matchesBrand;
        });

        setFilteredProducts(result);
    }
    if (loading) {
        return (
            <main className="app">
                <div className="container">
                    <p>Loading products...</p>
                </div>
            </main>
        );
    }

    return (
        <main className="app">
            <div className="container">
                <header className="header">
                    <h1>Vehicle Filter</h1>
                </header>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {!error && (
                    <>
                        <Filter
                            categories={categories}
                            products={products}
                            onFilter={handleFilter}
                        />

                        <Results products={filteredProducts} />
                    </>
                )}
            </div>
        </main>
    );
}

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />

            <Route
                path="/details/:productId"
                element={<DetailsRoute />}
            />
        </Routes>
    );
}

export default App;
