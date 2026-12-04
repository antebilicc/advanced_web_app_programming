
import { useState } from "react";

function Filter({ categories, products, onFilter }) {
    const [categoryId, setCategoryId] = useState("all");
    const [brand, setBrand] = useState("all");

    const brands = [
        ...new Set(products.map((product) => product.brand))
    ].filter(Boolean);

    function handleSubmit(event) {
        event.preventDefault();

        onFilter({
            categoryId,
            brand
        });
    }

    return (
        <section className="panel">
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="category-select">
                        Category
                    </label>

                    <select
                        id="category-select"
                        value={categoryId}
                        onChange={(event) =>
                            setCategoryId(event.target.value)
                        }
                    >
                        <option value="all">All categories</option>

                        {categories.map((category) => (
                            <option
                                key={category.id}
                                value={String(category.id)}
                            >
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="brand-select">
                        Brand
                    </label>

                    <select
                        id="brand-select"
                        value={brand}
                        onChange={(event) =>
                            setBrand(event.target.value)
                        }
                    >
                        <option value="all">All brands</option>

                        {brands.map((brandName) => (
                            <option key={brandName} value={brandName}>
                                {brandName}
                            </option>
                        ))}
                    </select>
                </div>

                <button type="submit" className="filter-button">
                    Filter
                </button>
            </form>
        </section>
    );
}

export default Filter;
