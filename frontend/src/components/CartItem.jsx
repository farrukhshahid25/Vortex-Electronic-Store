import React, { useContext } from 'react'
import { CartContext } from '../contexts/CartContext'
import useTotal from '../hooks/useTotal'

function CartItem(props) {

    const { updateQuantity, removeFromCart, cartLoading, cartReady } =
        useContext(CartContext)

    const item = props.item

    const total = useTotal(item.price, item.quantity)

    return (
        <div className="cart-item">

            <img
                src={item.image}
                alt={item.name}
                className="cart-image"
            />

            <div className="cart-product-details">

                <h3>{item.name}</h3>

                <p>Rs. {item.price}</p>

            </div>

            <div className="quantity-controls">

                <button
                    className="quantity-button"
                    disabled={cartLoading || !cartReady || item.quantity === 1}
                    onClick={() => updateQuantity(
                        item,
                        item.quantity - 1
                    )}
                >
                    -
                </button>

                <span className="quantity-value">
                    {item.quantity}
                </span>

                <button
                    className="quantity-button"
                    disabled={cartLoading || !cartReady || item.quantity >= 99}
                    onClick={() => updateQuantity(
                        item,
                        item.quantity + 1
                    )}
                >
                    +
                </button>

            </div>

            <div className="cart-item-price">
                Rs. {total}
            </div>

            <button
                className="remove-button"
                disabled={cartLoading || !cartReady}
                onClick={() => removeFromCart(item)}
            >
                Remove
            </button>

        </div>
    )
}

export default CartItem
