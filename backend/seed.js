const Product = require('./product');

const products = [
    {
        id: 1,
        name: "Wireless Earbuds",
        category: "Audio",
        price: 4499,
        description: "Wireless earbuds with clear sound and a charging case.",
        image: "/images/earbuds.webp"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        category: "Audio",
        price: 8999,
        description: "Comfortable wireless headphones for everyday listening.",
        image: "/images/headphones.webp"
    },
    {
        id: 3,
        name: "Power Bank",
        category: "Power Banks",
        price: 5999,
        description: "Portable power bank for charging your devices.",
        image: "/images/powerbank.webp"
    },
    {
        id: 4,
        name: "Fast Charger",
        category: "Chargers",
        price: 2499,
        description: "Compact charger for fast and convenient charging.",
        image: "/images/charger.webp"
    },
    {
        id: 5,
        name: "Bluetooth Speaker",
        category: "Audio",
        price: 5499,
        description: "Portable wireless speaker for enjoying music.",
        image: "/images/Bluetuth speaker.webp"
    },
    {
        id: 6,
        name: "USB-C Cable",
        category: "Accessories",
        price: 999,
        description: "Durable USB-C charging cable.",
        image: "/images/USB C CABLE.webp"
    },
    {
        id: 7,
        name: "Multi-Port Charger",
        category: "Chargers",
        price: 4999,
        description: "Charge multiple electronic devices together.",
        image: "/images/Multi-charger.webp"
    },
    {
        id: 8,
        name: "Premium Earbuds",
        category: "Audio",
        price: 11999,
        description: "Premium wireless earbuds with noise cancellation.",
        image: "/images/Premium Earbuds.webp"
    }
]

async function addProduct(product) {
    const existing = await Product.find({ id: product.id });

    if (existing.length === 0) {
        const newProduct = new Product(product);
        await newProduct.save();
    }
}

async function seedProducts() {
    await addProduct(products[0]);
    await addProduct(products[1]);
    await addProduct(products[2]);
    await addProduct(products[3]);
    await addProduct(products[4]);
    await addProduct(products[5]);
    await addProduct(products[6]);
    await addProduct(products[7]);

    console.log('Products are ready');
}

module.exports = seedProducts;
