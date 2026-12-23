//import express from 'express'
const express = require('express');
const app = express();

//Define your middleware
app.use(express.json());


//define your port
const PORT = 3000;

//Define your data storage
const products = [];

//Create a product
//define your ID
app.post('/api/products', (req, res) => {
    const { id,name, price, description, size, color, quantity, manufacturer, model, yearOfManufacturing } = req.body;
if (!id || !name || !price) {
    return res.status(400).json({ error: 'id, name, and price are required' });
}
else {
    const product = { id, name, price, description, size, color, quantity, manufacturer, model, yearOfManufacturing };
    products.push(product);
    res.status(201).json(product);
}
});


// get all products
app.get('/api/products', (req, res) => {
    res.json(products);
});



//get a product by id
app.get('/api/products/:id', (req, res) => {

    // Get the ID from the URL
    const id = Number(req.params.id);

    // Find the product with that ID
    const product = products.find((item) => item.id === id);

    // Check if the product exists
    if (!product) {
        return res.status(404).json({
            error: 'Product not found'
        });
    }

    // Return the product
    res.json(product);
});

// update a product by id
app.put('/api/products/:id', (req, res) => {

    // Get the product ID from the URL
    const id = Number(req.params.id);

    // Find the product
    const product = products.find(p => p.id === id);

    // Check if product exists
    if (!product) {
        return res.status(404).json({
            error: 'Product not found'
        });
    }

    // Update the product details
    Object.assign(product, req.body, { id });

    res.json({
        message: 'Product updated successfully',
        product: product
    });
});

// delete a product by id
app.delete('/api/products/:id', (req, res) => {

    // Get the ID from the URL
    const id = Number(req.params.id);

    // Find the product index
    const productIndex = products.findIndex(p => p.id === id);

    // Check if product exists
    if (productIndex === -1) {
        return res.status(404).json({
            error: 'Product not found'
        });
    }

    // Remove the product
    const deletedProduct = products.splice(productIndex, 1);

    res.json({
        message: 'Product deleted successfully',
        product: deletedProduct[0]
    });
});



app.listen (PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

//define your routes
app.get('/', (req, res) => {
    res.send('Hello World')
});


app.get('/api/data', (req, res) => {
    const data = {
        message: 'This is some data from the API',
        timestamp: new Date()
    };
    res.json(data);
}); 







