import React, { createContext, useState, useEffect } from 'react'
import api from '../api/axiosInstance'

export const CartContext = createContext()

function CartProvider({ children }) {
    const cartId = "vortex-demo"
    const [products, setProducts] = useState([])
    const [productsLoading, setProductsLoading] = useState(true)
    const [productsError, setProductsError] = useState("")
    const [cartItems, setCartItems] = useState([])
    const [cartLoading, setCartLoading] = useState(true)
    const [cartReady, setCartReady] = useState(false)
    const [cartError, setCartError] = useState("")
    const [lastOrder, setLastOrder] = useState(null)

    async function loadProducts() {
        setProductsLoading(true)
        setProductsError("")
        try {
            const response = await api.get('/products')
            setProducts(response.data)
        } catch (err) {
            setProductsError(err.response?.data?.error || 'Could not load products. Check the backend server.')
        } finally {
            setProductsLoading(false)
        }
    }

    async function getCart() {
        const response = await api.get(`/cart/${cartId}`)
        setCartItems(response.data)
        setCartReady(true)
    }

    async function refreshCart() {
        setCartLoading(true)
        setCartError("")
        try {
            await getCart()
        } catch (err) {
            setCartReady(false)
            setCartError(err.response?.data?.error || 'Could not load the cart. Check the backend server.')
        } finally {
            setCartLoading(false)
        }
    }

    useEffect(() => {
        loadProducts()
        refreshCart()
    }, [])

    async function addToCart(product) {
        if (cartLoading || !cartReady) {
            return
        }
        setCartLoading(true)
        setCartError("")
        try {
            await api.post(`/cart/${cartId}`, { id: product.id })
            try {
                await getCart()
            } catch (err) {
                setCartReady(false)
                setCartError('Product added, but the cart could not be refreshed.')
            }
        } catch (err) {
            setCartError(err.response?.data?.error || 'Could not add product. Refresh your cart before retrying.')
            setCartReady(false)
        } finally {
            setCartLoading(false)
        }
    }

    async function updateQuantity(product, quantity) {
        if (cartLoading || !cartReady || quantity < 1 || quantity > 99) {
            return
        }
        setCartLoading(true)
        setCartError("")
        try {
            await api.put(`/cart/${cartId}/${product.id}`, { quantity: quantity })
            try {
                await getCart()
            } catch (err) {
                setCartReady(false)
                setCartError('Quantity updated, but the cart could not be refreshed.')
            }
        } catch (err) {
            setCartError(err.response?.data?.error || 'Could not update quantity. Refresh your cart before retrying.')
            setCartReady(false)
        } finally {
            setCartLoading(false)
        }
    }

    async function removeFromCart(product) {
        if (cartLoading || !cartReady) {
            return
        }
        setCartLoading(true)
        setCartError("")
        try {
            await api.delete(`/cart/${cartId}/${product.id}`)
            try {
                await getCart()
            } catch (err) {
                setCartReady(false)
                setCartError('Product removed, but the cart could not be refreshed.')
            }
        } catch (err) {
            setCartError(err.response?.data?.error || 'Could not remove product. Refresh your cart before retrying.')
            setCartReady(false)
        } finally {
            setCartLoading(false)
        }
    }

    async function clearCart() {
        if (cartLoading || !cartReady) {
            return
        }
        setCartLoading(true)
        setCartError("")
        try {
            await api.delete(`/cart/${cartId}`)
            setCartItems([])
        } catch (err) {
            setCartError(err.response?.data?.error || 'Could not clear cart. Refresh your cart before retrying.')
            setCartReady(false)
        } finally {
            setCartLoading(false)
        }
    }

    async function placeOrder(formData) {
        if (cartLoading || !cartReady || cartItems.length === 0) {
            return
        }
        setCartLoading(true)
        setCartError("")
        try {
            const response = await api.post('/orders', {
                ...formData,
                cartId: cartId
            })
            setLastOrder(response.data)
            setCartItems([])
        } catch (err) {
            setCartError(err.response?.data?.error || 'Could not confirm the order. Check the database before retrying.')
            setCartReady(false)
        } finally {
            setCartLoading(false)
        }
    }

    let totalItems = 0
    let totalPrice = 0

    cartItems.map((item) => {
        totalItems = totalItems + item.quantity
        totalPrice = totalPrice + item.price * item.quantity
        return item
    })

    return (
        <CartContext.Provider value={{
            products, productsLoading, productsError, loadProducts,
            cartItems, cartLoading, cartReady, cartError, refreshCart,
            addToCart, updateQuantity, removeFromCart, clearCart,
            placeOrder, lastOrder, totalItems, totalPrice
        }}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider
