const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// Product data
const products = [
    {
        id: '1',
        name: 'boAt Wireless Headphones',
        price: 1499
    },
    {
        id: '2',
        name: 'Fire-Boltt Smartwatch',
        price: 1999
    }
];
// Store orders in memory
let orders = [];

// Get all products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Place an order
app.post('/api/orders', (req, res) => {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
            error: 'Shopping cart is empty'
        });
    }

    let total = 0;
    const orderItems = [];

    for (const item of items) {
        const product = products.find(p => p.id === String(item.id));

        if (!product) {
            return res.status(400).json({
                error: 'Invalid product'
            });
        }

        const quantity = Number(item.quantity ?? 1);

        if (!Number.isInteger(quantity) || quantity <= 0) {
            return res.status(400).json({
                error: 'Invalid product quantity'
            });
        }

        total += product.price * quantity;

        orderItems.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity
        });
    }

    const newOrder = {
        orderId: Date.now().toString(),
        items: orderItems,
        total: total,
        date: new Date().toISOString()
    };

    orders.push(newOrder);

    res.status(201).json({
        message: 'Order placed successfully',
        order: newOrder
    });
});

// View all orders
app.get('/api/orders', (req, res) => {
    res.json(orders);
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`E-commerce Store running at http://localhost:${PORT}`);
});