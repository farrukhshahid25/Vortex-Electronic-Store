import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../contexts/CartContext'
import CartItem from './CartItem'
import Checkout from './Checkout'
import './Cart.css'

function Cart() {
    const { cartItems, clearCart, totalItems, totalPrice, cartLoading,
        cartReady, cartError, refreshCart, lastOrder } = useContext(CartContext)

    return (
        <section className="cart-section">
            <h2 className="section-heading">Shopping Cart</h2>

            {lastOrder && (
                <div className="api-success">
                    <h3>Order placed successfully!</h3>
                    <p>Your Order ID: <strong>{lastOrder.orderId}</strong></p>
                    <p>Save this ID to check your order status.</p>
                    <Link to="/track" className="primary-button">Track My Order</Link>
                </div>
            )}

            {cartLoading && <p className="api-notice">Updating cart...</p>}
            {cartError && (
                <div className="api-error">
                    <p>{cartError}</p>
                    <button className="primary-button" disabled={cartLoading} onClick={refreshCart}>Refresh Cart</button>
                </div>
            )}

            {cartReady && (totalItems === 0 ? (
                <div className="empty-cart">
                    <h3>Your cart is empty</h3>
                    <p>Add some products to your cart to start shopping.</p>
                </div>
            ) : (
                <>
                    <div className="cart-container">
                        <div className="cart-products">
                            {cartItems.map((item) => (
                                <CartItem key={item.id} item={item} />
                            ))}
                        </div>
                        <div className="cart-summary">
                            <h3>Order Summary</h3>
                            <div className="summary-row">
                                <span>Total Items</span>
                                <span>{totalItems}</span>
                            </div>
                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>Rs. {totalPrice}</span>
                            </div>
                            <div className="summary-total">
                                <span>Total</span>
                                <span>Rs. {totalPrice}</span>
                            </div>
                            <button className="clear-cart-button" disabled={cartLoading} onClick={clearCart}>Clear Cart</button>
                        </div>
                    </div>
                    <Checkout />
                </>
            ))}
        </section>
    )
}

export default Cart
