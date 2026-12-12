import React from 'react'

function ProductCard(props) {

    return (
        <div className="product-card">

            <img
                src={props.product.image}
                alt={props.product.name}
                className="product-image"
            />

            <div className="product-details">

                <span className="product-category">
                    {props.product.category}
                </span>

                <h2 className="product-name">
                    {props.product.name}
                </h2>

                <p className="product-description">
                    {props.product.description}
                </p>

                <h3 className="product-price">
                    Rs. {props.product.price}
                </h3>

                {props.onAddToCart && (

                    <button
                        className="add-to-cart-button"
                        disabled={props.disabled}
                        onClick={() => props.onAddToCart(
                            props.product
                        )}
                    >
                        Add to Cart
                    </button>

                )}

            </div>

        </div>
    )
}

export default ProductCard
