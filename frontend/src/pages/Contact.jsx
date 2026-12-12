import React, { useState } from 'react'
import api from '../api/axiosInstance'
import styles from './Contact.module.css'

function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    })

    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")

    function handleChange(e) {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })

    }

    async function handleSubmit(e) {

        e.preventDefault()

        setLoading(true)
        setSuccess("")
        setError("")

        try {

            await api.post('/contacts', formData)

            setSuccess("Message sent successfully!")

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            })

        } catch (err) {

            setError(
                err.response?.data?.error ||
                "Could not send message. Please try again."
            )

        } finally {

            setLoading(false)

        }

    }

    return (
        <div className={styles.contactPage}>

            <section className={styles.contactBanner + " theme-banner"}>

                <h1>Contact Us</h1>

                <p>We are here to help you.</p>

            </section>

            <section className={styles.contactContainer}>

                <div className={styles.contactInformation + " theme-info"}>

                    <h2>Get in Touch</h2>

                    <p>
                        Have a question about our products
                        or your order? Contact our customer
                        support team.
                    </p>

                    <div className={styles.informationItem}>

                        <h3>Location</h3>

                        <p>Lahore, Pakistan</p>

                    </div>

                    <div className={styles.informationItem}>

                        <h3>Customer Support</h3>

                        <p>
                            For product information, order
                            queries and general assistance,
                            please use our contact form.
                        </p>

                    </div>

                    <div className={styles.informationItem}>

                        <h3>Working Hours</h3>

                        <p>Monday - Saturday</p>

                        <p>10:00 AM - 6:00 PM</p>

                    </div>

                </div>

                <div className={styles.contactFormContainer + " theme-panel"}>

                    <h2>Send Us a Message</h2>

                    <form
                        className={styles.contactForm}
                        onSubmit={handleSubmit}
                    >

                        <div className={styles.formGroup}>

                            <label htmlFor="contactName">
                                Full Name
                            </label>

                            <input
                                id="contactName"
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className={styles.formGroup}>

                            <label htmlFor="contactEmail">
                                Email Address
                            </label>

                            <input
                                id="contactEmail"
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className={styles.formGroup}>

                            <label htmlFor="contactSubject">
                                Subject
                            </label>

                            <input
                                id="contactSubject"
                                type="text"
                                name="subject"
                                placeholder="Enter subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className={styles.formGroup}>

                            <label htmlFor="contactMessage">
                                Message
                            </label>

                            <input
                                id="contactMessage"
                                type="text"
                                name="message"
                                placeholder="Enter your message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <button
                            type="submit"
                            className={styles.submitButton}
                            disabled={loading}
                        >
                            {loading ? "Sending..." : "Send Message"}
                        </button>

                    </form>

                    {success && (
                        <p className="api-success">{success}</p>
                    )}

                    {error && (
                        <p className="api-error">{error}</p>
                    )}

                </div>

            </section>

        </div>
    )
}

export default Contact