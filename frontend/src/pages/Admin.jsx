import React, { useState } from 'react'
import api from '../api/axiosInstance'
import styles from './Admin.module.css'

function Admin() {

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    })

    const [adminData, setAdminData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    function handleChange(e) {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })

    }

    async function getAdminData() {

        setLoading(true)
        setError("")

        try {

            const response = await api.post(
                '/admin/data',
                formData
            )

            setAdminData(response.data)

        } catch (err) {

            setAdminData(null)

            setError(
                err.response?.data?.error ||
                "Could not connect to the backend."
            )

        } finally {

            setLoading(false)

        }

    }

    async function handleLogin(e) {

        e.preventDefault()

        await getAdminData()

    }

    function handleLogout() {

        setAdminData(null)

        setFormData({
            username: "",
            password: ""
        })

        setError("")

    }

    if (!adminData) {

        return (
            <div className={styles.loginPage}>

                <div className={styles.loginCard + " theme-panel"}>

                    <div className={styles.loginLogo}>
                        V
                    </div>

                    <h1>Admin Login</h1>

                    <p>
                        Sign in to manage your Vortex store.
                    </p>

                    <form
                        className={styles.loginForm}
                        onSubmit={handleLogin}
                    >

                        <label htmlFor="username">
                            Username
                        </label>

                        <input
                            id="username"
                            type="text"
                            name="username"
                            placeholder="Enter username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                        />

                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Enter password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />

                        <button
                            type="submit"
                            className={styles.loginButton}
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    {error && (
                        <p className="api-error">
                            {error}
                        </p>
                    )}

                    <p className={styles.loginNote}>
                        Administrator access only
                    </p>

                </div>

            </div>
        )

    }

    const carts = adminData.carts
    const contacts = adminData.contacts
    const orders = adminData.orders

    let totalCartItems = 0
    let totalCartPrice = 0

    carts.map((item) => {

        totalCartItems = totalCartItems + item.quantity

        totalCartPrice =
            totalCartPrice + item.price * item.quantity

        return item

    })

    return (
        <div className={styles.adminPage}>

            <section className={styles.adminBanner + " theme-banner"}>

                <h1>Admin Dashboard</h1>

                <p>Welcome to Vortex Administration</p>

            </section>

            <div className={styles.adminActions}>

                <h2>Store Overview</h2>

                <div className={styles.actionButtons}>

                    <button
                        className="primary-button"
                        onClick={getAdminData}
                        disabled={loading}
                    >
                        {loading ? "Loading..." : "Refresh Data"}
                    </button>

                    <button
                        className={styles.logoutButton}
                        onClick={handleLogout}
                        disabled={loading}
                    >
                        Logout
                    </button>

                </div>

            </div>

            <div className={styles.statsContainer}>

                <div className={styles.statCard + " theme-panel"}>

                    <p>Items in Carts</p>

                    <h2>{totalCartItems}</h2>

                </div>

                <div className={styles.statCard + " theme-panel"}>

                    <p>Cart Value</p>

                    <h2>Rs. {totalCartPrice}</h2>

                </div>

                <div className={styles.statCard + " theme-panel"}>

                    <p>Contact Messages</p>

                    <h2>{contacts.length}</h2>

                </div>

                <div className={styles.statCard + " theme-panel"}>

                    <p>Total Orders</p>

                    <h2>{orders.length}</h2>

                </div>

            </div>

            <section className={styles.adminSection + " theme-panel"}>

                <h2>Customer Shopping Carts</h2>

                {carts.length === 0 ? (

                    <p>No products added to carts.</p>

                ) : (

                    <div className={styles.tableContainer}>

                        <table className={styles.dataTable}>

                            <thead>

                                <tr>
                                    <th>Product</th>
                                    <th>Cart ID</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Total</th>
                                </tr>

                            </thead>

                            <tbody>

                                {carts.map((item) => (

                                    <tr key={item._id}>

                                        <td>

                                            <div className={styles.productInfo}>

                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                />

                                                <span>{item.name}</span>

                                            </div>

                                        </td>

                                        <td>{item.cartId}</td>

                                        <td>Rs. {item.price}</td>

                                        <td>{item.quantity}</td>

                                        <td>
                                            Rs. {item.price * item.quantity}
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

            <section className={styles.adminSection + " theme-panel"}>

                <h2>Contact Messages</h2>

                {contacts.length === 0 ? (

                    <p>No contact messages received.</p>

                ) : (

                    <div className={styles.recordsContainer}>

                        {contacts.map((contact) => (

                            <div
                                key={contact._id}
                                className={styles.recordCard + " theme-panel"}
                            >

                                <h3>{contact.subject}</h3>

                                <p>
                                    <strong>Name: </strong>
                                    {contact.name}
                                </p>

                                <p>
                                    <strong>Email: </strong>
                                    {contact.email}
                                </p>

                                <p>
                                    <strong>Message: </strong>
                                    {contact.message}
                                </p>

                            </div>

                        ))}

                    </div>

                )}

            </section>

            <section className={styles.adminSection + " theme-panel"}>

                <h2>Customer Orders</h2>

                {orders.length === 0 ? (

                    <p>No orders placed yet.</p>

                ) : (

                    <div className={styles.recordsContainer}>

                        {orders.map((order) => (

                            <div
                                key={order._id}
                                className={styles.recordCard + " theme-panel"}
                            >

                                <h3>Order Details</h3>

                                <p>
                                    <strong>Order ID: </strong>
                                    {order.orderId}
                                </p>

                                <p>
                                    <strong>Name: </strong>
                                    {order.name}
                                </p>

                                <p>
                                    <strong>Email: </strong>
                                    {order.email}
                                </p>

                                <p>
                                    <strong>Mobile: </strong>
                                    {order.mobile}
                                </p>

                                <p>
                                    <strong>Address: </strong>
                                    {order.address}
                                </p>

                                <p>
                                    <strong>Status: </strong>
                                    {order.status}
                                </p>

                                <h3>Purchased Products</h3>

                                {order.products.map((product) => (

                                    <p key={product.productId}>

                                        {product.name} × {product.quantity}

                                    </p>

                                ))}

                                <h3>
                                    Total: Rs. {order.totalPrice}
                                </h3>

                            </div>

                        ))}

                    </div>

                )}

            </section>

        </div>
    )
}

export default Admin