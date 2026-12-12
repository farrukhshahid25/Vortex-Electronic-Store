import React, { useContext } from 'react'
import ProductCard from '../components/ProductCard'
import Cart from '../components/Cart'
import { CartContext } from '../contexts/CartContext'

function Shop(props) {

    const {
        products,
        productsLoading,
        productsError,
        loadProducts,
        addToCart,
        cartLoading,
        cartReady
    } = useContext(CartContext)

    const categories = [
        "All",
        "Audio",
        "Chargers",
        "Power Banks",
        "Accessories"
    ]

    const matchingProducts = []

    products.map((product) => {

        if (
            props.category === "All" ||
            product.category === props.category
        ) {

            matchingProducts.push(product)

        }

        return product

    })

    function resetFilters() {
        props.setCategory("All")
    }

    return (
        <div className="shop-page">

            <section className="shop-banner">

                <h1>Shop Products</h1>

                <p>
                    Explore our collection of electronics
                    and accessories.
                </p>

            </section>

            <div className="shop-filters">

                <label htmlFor="category">
                    Category:
                </label>

                <select
                    id="category"
                    className="category-select"
                    value={props.category}
                    onChange={(e) =>
                        props.setCategory(e.target.value)
                    }
                >

                    {categories.map((category) => (

                        <option key={category} value={category}>
                            {category}
                        </option>

                    ))}

                </select>

                <button
                    className="reset-button"
                    onClick={resetFilters}
                >
                    Reset Filters
                </button>

            </div>

            <p className="product-count">
                Showing {matchingProducts.length} of {products.length} products
            </p>

            {productsLoading && (
                <p className="api-notice">
                    Loading products...
                </p>
            )}

            {productsError && (

                <div className="api-error">

                    <p>{productsError}</p>

                    <button
                        className="primary-button"
                        onClick={loadProducts}
                    >
                        Try Again
                    </button>

                </div>

            )}

            {!productsLoading && !productsError && (

                matchingProducts.length > 0 ? (

                    <div className="product-grid">

                        {matchingProducts.map((product) => (

                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={addToCart}
                                disabled={cartLoading || !cartReady}
                            />

                        ))}

                    </div>

                ) : (

                    <div className="no-products">

                        <h2>No Products Found</h2>

                        <p>Please select another category.</p>

                    </div>

                )

            )}

            <Cart />

        </div>
    )
}

export default Shop