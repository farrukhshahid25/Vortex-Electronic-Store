import React, { useState, useContext } from 'react'
import { CartContext } from '../contexts/CartContext'
import styles from './Checkout.module.css'

function Checkout() {

    const { totalPrice, cartLoading, cartReady, placeOrder } =
        useContext(CartContext)

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        address: ""
    })

    function handleChange(e) {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })

    }

    async function handleSubmit(e) {

        e.preventDefault()

        await placeOrder(formData)

    }

    return (
        <section className={styles.checkout + " theme-panel"}>

            <h2 className={styles.heading}>
                Checkout
            </h2>

            <p>
                Enter your delivery information to continue.
            </p>

            <form
                className={styles.checkoutForm}
                onSubmit={handleSubmit}
            >

                <div className={styles.formGroup}>

                    <label htmlFor="name">Full Name</label>

                    <input
                        id="name"
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                </div>

                <div className={styles.formGroup}>

                    <label htmlFor="email">Email Address</label>

                    <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                </div>

                <div className={styles.formGroup}>

                    <label htmlFor="mobile">Mobile Number</label>

                    <input
                        id="mobile"
                        type="text"
                        name="mobile"
                        placeholder="Enter your mobile number"
                        value={formData.mobile}
                        onChange={handleChange}
                        required
                    />

                </div>

                <div className={styles.formGroup}>

                    <label htmlFor="address">Delivery Address</label>

                    <input
                        id="address"
                        type="text"
                        name="address"
                        placeholder="Enter your complete address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />

                </div>

                <div className={styles.paymentMethod + " theme-subpanel"}>

                    <h3>Payment Method</h3>

                    <p>Cash on Delivery</p>

                </div>

                <div className={styles.orderTotal + " theme-total"}>

                    <span>Total Amount</span>

                    <span>Rs. {totalPrice}</span>

                </div>

                <button
                    type="submit"
                    className={styles.checkoutButton}
                    disabled={cartLoading || !cartReady}
                >
                    {cartLoading ? "Processing..." : "Place Order"}
                </button>

            </form>

        </section>
    )
}

export default Checkout