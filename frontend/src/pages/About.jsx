import React from 'react'
import { Link } from 'react-router-dom'

function About() {

    const objectives = [
        {
            id: 1,
            title: "Quality Products",
            description: "Provide reliable electronic products for everyday use."
        },
        {
            id: 2,
            title: "Affordable Prices",
            description: "Offer quality electronics at reasonable prices."
        },
        {
            id: 3,
            title: "Easy Shopping",
            description: "Make online shopping simple and convenient."
        },
        {
            id: 4,
            title: "Customer Support",
            description: "Help customers with their queries and orders."
        }
    ]

    return (
        <div className="about-page">

            <section className="about-banner">
                <h1>About Vortex</h1>
                <p>Technology for your everyday life.</p>
            </section>

            <section className="about-introduction">

                <div className="about-description">

                    <h2>Who We Are</h2>

                    <p>
                        Vortex is an online electronics store designed
                        to provide quality electronic products and
                        accessories at affordable prices.
                    </p>

                    <p>
                        Our collection includes wireless earbuds,
                        headphones, chargers, power banks and other
                        electronic accessories.
                    </p>

                    <p>
                        Our purpose is to make online shopping easy
                        for students, professionals and technology
                        enthusiasts.
                    </p>

                    <Link to="/shop" className="primary-button">
                        Explore Products
                    </Link>

                </div>

                <img
                    src="/images/headphones.webp"
                    alt="Wireless Headphones"
                    className="about-image"
                />

            </section>

            <section className="mission-section">

                <h2>Our Mission</h2>

                <p>
                    Our mission is to provide customers with quality
                    electronics through a simple, reliable and
                    convenient online shopping experience.
                </p>

            </section>

            <section className="objectives-section">

                <h2 className="section-heading">
                    Our Objectives
                </h2>

                <div className="objectives-grid">

                    {objectives.map((objective) => (
                        <div
                            className="objective-card"
                            key={objective.id}
                        >
                            <h3>{objective.title}</h3>
                            <p>{objective.description}</p>
                        </div>
                    ))}

                </div>

            </section>

        </div>
    )
}

export default About