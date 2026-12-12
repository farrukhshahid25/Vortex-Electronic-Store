require('dotenv').config();

const express = require('express');
const app = express();

const cors = require('cors');

const connectDatabase = require('./db');
const Product = require('./product');
const Cart = require('./cart');
const Order = require('./order');
const Contact = require('./contact');
const seedProducts = require('./seed');

const port = process.env.PORT || 3000;

const adminUsername = process.env.ADMIN_USERNAME || 'admin';
const adminPassword = process.env.ADMIN_PASSWORD;

const frontendUrls = (process.env.FRONTEND_URL || 'http://localhost:5173,http://127.0.0.1:5173')
    .split(',')
    .map((url) => url.trim());

app.use(cors({
    origin: frontendUrls
}));

app.use(express.json());


app.get('/products', async (req, res) => {

    try {

        const products = await Product.find();

        res.status(200).json(products);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: 'Error while fetching products'
        });

    }

});


app.get('/cart/:cartId', async (req, res) => {

    try {

        const cart = await Cart.find({
            cartId: req.params.cartId
        });

        res.status(200).json(cart);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: 'Error while fetching cart'
        });

    }

});


app.post('/cart/:cartId', async (req, res) => {

    try {

        const cartId = req.params.cartId;
        const productId = Number(req.body.id);

        const products = await Product.find({
            id: productId
        });

        if (products.length === 0) {

            return res.status(404).json({
                error: 'Product not found'
            });

        }

        const product = products[0];

        const existing = await Cart.find({
            cartId: cartId,
            id: productId
        });

        if (existing.length > 0) {

            const quantity = existing[0].quantity + 1;

            if (quantity > 99) {

                return res.status(400).json({
                    error: 'Maximum quantity is 99'
                });

            }

            const response = await Cart.findOneAndUpdate(
                {
                    cartId: cartId,
                    id: productId
                },
                {
                    quantity: quantity
                },
                {
                    new: true,
                    runValidators: true
                }
            );

            return res.status(200).json(response);

        }

        const newItem = new Cart({

            cartId: cartId,
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            description: product.description,
            image: product.image,
            quantity: 1

        });

        const response = await newItem.save();

        res.status(201).json(response);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: 'Error while adding product'
        });

    }

});


app.put('/cart/:cartId/:id', async (req, res) => {

    try {

        const quantity = Number(req.body.quantity);

        if (!(quantity >= 1 && quantity <= 99) || quantity % 1 !== 0) {

            return res.status(400).json({
                error: 'Enter a whole quantity from 1 to 99'
            });

        }

        const response = await Cart.findOneAndUpdate(
            {
                cartId: req.params.cartId,
                id: Number(req.params.id)
            },
            {
                quantity: quantity
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!response) {

            return res.status(404).json({
                error: 'Cart item not found'
            });

        }

        res.status(200).json(response);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: 'Error while updating cart'
        });

    }

});


app.delete('/cart/:cartId/:id', async (req, res) => {

    try {

        const response = await Cart.deleteOne({

            cartId: req.params.cartId,
            id: Number(req.params.id)

        });

        if (response.deletedCount === 0) {

            return res.status(404).json({
                error: 'Cart item not found'
            });

        }

        res.status(200).json({
            message: 'Product removed successfully'
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: 'Error while removing product'
        });

    }

});


app.delete('/cart/:cartId', async (req, res) => {

    try {

        await Cart.deleteMany({
            cartId: req.params.cartId
        });

        res.status(200).json({
            message: 'Cart cleared successfully'
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: 'Error while clearing cart'
        });

    }

});


app.post('/orders', async (req, res) => {

    try {

        const data = req.body;

        if (
            !data.cartId ||
            !data.name ||
            !data.email ||
            !data.mobile ||
            !data.address
        ) {

            return res.status(400).json({
                error: 'Complete all checkout fields'
            });

        }

        const cart = await Cart.find({
            cartId: data.cartId
        });

        if (cart.length === 0) {

            return res.status(400).json({
                error: 'Your cart is empty'
            });

        }

        let totalItems = 0;
        let totalPrice = 0;

        const orderItems = cart.map((item) => {

            totalItems = totalItems + item.quantity;

            totalPrice =
                totalPrice + item.price * item.quantity;

            return {

                productId: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity

            };

        });

        const newOrder = new Order({

            name: data.name,
            email: data.email,
            mobile: data.mobile,
            address: data.address,
            products: orderItems,
            totalItems: totalItems,
            totalPrice: totalPrice,
            paymentMethod: 'Cash on Delivery',
            status: 'Processing'

        });

        newOrder.orderId = 'VTX-' + String(newOrder._id);

        const response = await newOrder.save();

        await Cart.deleteMany({
            cartId: data.cartId
        });

        res.status(201).json(response);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: 'Error while placing order'
        });

    }

});


app.get('/orders/:orderId', async (req, res) => {

    try {

        const orders = await Order.find({
            orderId: req.params.orderId
        });

        if (orders.length === 0) {

            return res.status(404).json({
                error: 'Order not found'
            });

        }

        const order = orders[0];

        res.status(200).json({

            orderId: order.orderId,
            name: order.name,
            totalItems: order.totalItems,
            totalPrice: order.totalPrice,
            paymentMethod: order.paymentMethod,
            status: order.status

        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: 'Error while tracking order'
        });

    }

});


app.post('/contacts', async (req, res) => {

    try {

        const data = req.body;

        if (
            !data.name ||
            !data.email ||
            !data.subject ||
            !data.message
        ) {

            return res.status(400).json({
                error: 'Complete all contact fields'
            });

        }

        const newContact = new Contact({

            name: data.name,
            email: data.email,
            subject: data.subject,
            message: data.message

        });

        const response = await newContact.save();

        res.status(201).json(response);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: 'Error while saving message'
        });

    }

});


app.post('/admin/data', async (req, res) => {

    try {

        const data = req.body;

        if (!adminPassword) {

            return res.status(503).json({
                error: 'Admin password is not configured'
            });

        }

        if (
            data.username !== adminUsername ||
            data.password !== adminPassword
        ) {

            return res.status(401).json({
                error: 'Invalid username or password'
            });

        }

        const carts = await Cart.find();

        const contacts = await Contact.find();

        const orders = await Order.find();

        res.status(200).json({

            carts: carts,
            contacts: contacts,
            orders: orders

        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: 'Error while fetching admin data'
        });

    }

});


async function startServer() {

    try {

        await connectDatabase();

        await seedProducts();

        app.listen(port, '127.0.0.1', () => {

            console.log('Server is running on port ' + port);

        });

    } catch (err) {

        console.log(err);

    }

}

startServer();