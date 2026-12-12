import React, { useState } from 'react'
import api from '../api/axiosInstance'
import styles from './TrackOrder.module.css'

function TrackOrder() {

    const [orderId, setOrderId] = useState("")
    const [order, setOrder] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    async function handleSubmit(e) {

        e.preventDefault()

        setOrder(null)
        setError("")
        setLoading(true)

        try {

            const response = await api.get(`/orders/${orderId}`)

            setOrder(response.data)

        } catch (err) {

            setError(
                err.response?.data?.error ||
                "Could not track the order."
            )

        } finally {

            setLoading(false)

        }

    }

    return (
        <div className={styles.trackPage}>

            <section className={styles.trackBanner + " theme-banner"}>

                <h1>Track My Order</h1>

                <p>Check the current status of your order.</p>

            </section>

            <section className={styles.trackingContainer + " theme-panel"}>

                <h2>Enter Your Order ID</h2>

                <p>
                    Enter the unique order ID provided
                    when your order was placed.
                </p>

                <form
                    className={styles.trackingForm}
                    onSubmit={handleSubmit}
                >

                    <input
                        type="text"
                        aria-label="Order ID"
                        placeholder="Enter Order ID"
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                        required
                    />

                    <button
                        type="submit"
                        className={styles.trackButton}
                        disabled={loading}
                    >
                        {loading ? "Tracking..." : "Track Order"}
                    </button>

                </form>

                {error && (
                    <div className="api-error">{error}</div>
                )}

            </section>

            {order && (

                <section className={styles.orderDetails + " theme-panel"}>

                    <div className={styles.orderHeading}>

                        <h2>Order Details</h2>

                        <span className={styles.orderStatus + " theme-status"}>
                            {order.status}
                        </span>

                    </div>

                    <div className={styles.detailsRow + " theme-details-row"}>

                        <span>Order ID</span>

                        <strong>{order.orderId}</strong>

                    </div>

                    <div className={styles.detailsRow + " theme-details-row"}>

                        <span>Customer Name</span>

                        <strong>{order.name}</strong>

                    </div>

                    <div className={styles.detailsRow + " theme-details-row"}>

                        <span>Total Items</span>

                        <strong>{order.totalItems}</strong>

                    </div>

                    <div className={styles.detailsRow + " theme-details-row"}>

                        <span>Payment Method</span>

                        <strong>{order.paymentMethod}</strong>

                    </div>

                    <div className={styles.detailsRow + " theme-details-row"}>

                        <span>Order Status</span>

                        <strong>{order.status}</strong>

                    </div>

                    <div className={styles.totalRow + " theme-total"}>

                        <span>Total Amount</span>

                        <strong>Rs. {order.totalPrice}</strong>

                    </div>

                </section>

            )}

        </div>
    )
}

export default TrackOrder