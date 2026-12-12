import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../contexts/CartContext'
import styles from './Header.module.css'

function Header() {

    const { totalItems } = useContext(CartContext)

    return (
        <header className={styles.header}>

            <div className={styles.logoContainer}>

                <Link to="/" className={styles.logo}>
                    V
                </Link>

            </div>

            <div className={styles.brand}>

                <h1>VORTEX</h1>

                <p>Online Electronics Store</p>

            </div>

            <div className={styles.headerActions}>

                <Link
                    to="/shop"
                    className={styles.cartLink}
                >
                    Cart ({totalItems})
                </Link>

            </div>

        </header>
    )
}

export default Header