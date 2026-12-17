
import React, { Component } from "react";
import { Link } from "react-router-dom";
import { getAllCars } from "./api.js";

class Details extends Component {
    constructor(props) {
        super(props);

        this.state = {
            product: null,
            loading: true,
            error: ""
        };
    }

    componentDidMount() {
        this.loadProduct();
    }

    async loadProduct() {
        try {
            this.setState({
                loading: true,
                error: ""
            });

            const products = await getAllCars();

            const product = products.find(
                (item) => String(item.id) === String(this.props.productId)
            );

            if (!product) {
                throw new Error("Product not found");
            }

            this.setState({
                product,
                loading: false
            });
        } catch (error) {
            this.setState({
                error: error.message,
                loading: false
            });
        }
    }

    render() {
        const { product, loading, error } = this.state;

        if (loading) {
            return (
                <main className="app">
                    <div className="container">
                        <p>Loading product details...</p>
                    </div>
                </main>
            );
        }

        if (error || !product) {
            return (
                <main className="app">
                    <div className="container">
                        <p className="error-message">
                            {error || "Product not found."}
                        </p>

                        <Link to="/" className="back-button">
                            Back to filter
                        </Link>
                    </div>
                </main>
            );
        }

        return (
            <main className="app">
                <div className="container">
                    <section className="panel">
                        <h1>Vehicle Details</h1>

                        <div className="details-content">
                            <h2>
                                {product.brand} {product.name}
                            </h2>

                            <p>
                                <strong>ID:</strong> {product.id}
                            </p>

                            <p>
                                <strong>Brand:</strong> {product.brand}
                            </p>

                            <p>
                                <strong>Model:</strong> {product.name}
                            </p>

                            <p>
                                <strong>Category:</strong>{" "}
                                {product.categoryName}
                            </p>
                        </div>

                        <Link to="/" className="back-button">
                            Back to filter
                        </Link>
                    </section>
                </div>
            </main>
        );
    }
}

export default Details;
