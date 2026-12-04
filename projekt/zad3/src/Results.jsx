
import { Link } from "react-router-dom";

function Results({ products }) {
    return (
        <section className="panel">
            <h2>Results</h2>

            {products.length === 0 ? (
                <p className="empty-message">
                    No products found.
                </p>
            ) : (
                <div className="results-list">
                    {products.map((product) => (
                        <div className="product-card" key={product.id}>
                            <div>
                                <h3>
                                    {product.brand} {product.name}
                                </h3>

                                <p>
                                    Category: {product.categoryName}
                                </p>

                                <p>
                                    Brand: {product.brand}
                                </p>
                            </div>

                            <Link
                                className="details-button"
                                to={`/details/${product.id}`}
                            >
                                Details
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Results;
