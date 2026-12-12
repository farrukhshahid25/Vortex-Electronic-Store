import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Shop from './pages/Shop'
import TrackOrder from './pages/TrackOrder'
import Contact from './pages/Contact'
import Admin from './pages/Admin'

import CartProvider from './contexts/CartContext'

import './ApiStatus.css'
import './DarkMode.css'

function App() {

    const [category, setCategory] = useState("All")
    const [darkMode, setDarkMode] = useState(false)

    return (
        <CartProvider>

            <div className={darkMode ? "website dark-mode" : "website"}>

                <Header />

                <Navbar
                    darkMode={darkMode}
                    setDarkMode={setDarkMode}
                />

                <main className="main-content">

                    <Routes>

                        <Route
                            path="/"
                            element={
                                <Home setCategory={setCategory} />
                            }
                        />

                        <Route
                            path="/about"
                            element={<About />}
                        />

                        <Route
                            path="/shop"
                            element={
                                <Shop
                                    category={category}
                                    setCategory={setCategory}
                                />
                            }
                        />

                        <Route
                            path="/track"
                            element={<TrackOrder />}
                        />

                        <Route
                            path="/contact"
                            element={<Contact />}
                        />

                        <Route
                            path="/admin"
                            element={<Admin />}
                        />

                    </Routes>

                </main>

                <Footer />

            </div>

        </CartProvider>
    )
}

export default App