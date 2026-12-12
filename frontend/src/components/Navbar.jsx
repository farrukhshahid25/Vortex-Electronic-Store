import React from 'react'
import { Link } from 'react-router-dom'

function Navbar(props) {

    return (
        <nav className="navbar font-bold">

            <div className="nav-links">

                <Link to="/" className="nav-link">
                    Home
                </Link>

                <Link to="/about" className="nav-link">
                    About Us
                </Link>

                <Link to="/shop" className="nav-link">
                    Shop
                </Link>

                <Link to="/track" className="nav-link">
                    Track My Order
                </Link>

                <Link to="/contact" className="nav-link">
                    Contact Us
                </Link>

                <Link to="/admin" className="nav-link">
                    Admin Login
                </Link>

                <button
                    type="button"
                    className="theme-toggle"
                    onClick={() => props.setDarkMode(!props.darkMode)}
                >
                    {props.darkMode ? "Light Mode" : "Dark Mode"}
                </button>

            </div>

        </nav>
    )
}

export default Navbar