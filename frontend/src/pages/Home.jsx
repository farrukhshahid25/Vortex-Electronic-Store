import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { CartContext } from '../contexts/CartContext'

function Home(props) {

    const {
        products,
        productsLoading,
        productsError,
        loadProducts
    } = useContext(CartContext)

    const categories = [
        "Audio",
        "Chargers",
        "Power Banks",
        "Accessories"
    ]

    const featuredProducts = products.slice(0, 4)

    function showAllProducts() {
        props.setCategory("All")
    }

    function selectCategory(category) {
        props.setCategory(category)
    }

    return (
        <div className="home-page">

            <section className="hero-section">

                <div className="hero-content">

                    <span className="hero-label">
                        WELCOME TO VORTEX
                    </span>

                    <h1>Power Your Everyday.</h1>

                    <p>
                        Discover quality electronics and
                        accessories for your everyday needs.
                    </p>

                    <Link
                        to="/shop"
                        className="shop-button"
                        onClick={showAllProducts}
                    >
                        Shop Now
                    </Link>

                </div>

                <img
                    src="/images/headphones.webp"
                    alt="Wireless Headphones"
                    className="hero-image"
                />

            </section>

            <section className="categories-section">

                <h2 className="section-heading">
                    Shop by Category
                </h2>

                <div className="category-grid">

                    {categories.map((category) => (

                        <Link
                            key={category}
                            to="/shop"
                            className="category-card"
                            onClick={() => selectCategory(category)}
                        >
                            {category}
                        </Link>

                    ))}

                </div>

            </section>

            <section className="featured-section">

                <h2 className="section-heading">
                    Featured Products
                </h2>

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

                {!productsLoading && !productsError &&
                    products.length === 0 && (

                        <p className="api-notice">
                            No products available.
                        </p>

                )}

                <div className="product-grid">

                    {featuredProducts.map((product) => (

                        <ProductCard
                            key={product.id}
                            product={product}
                        />

                    ))}

                </div>

                <div className="view-products">

                    <Link
                        to="/shop"
                        className="primary-button"
                        onClick={showAllProducts}
                    >
                        View All Products
                    </Link>

                </div>

            </section>

        </div>
    )
}

export default Home