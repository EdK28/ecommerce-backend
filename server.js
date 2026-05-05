const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes');
const cors = require ('cors');

const corsHandler = cors ({
    origin: "*",
    methods: "GET,POST,PUT,DELETE",
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 200,
    preflightContinue: true,
});

const startServer = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/ecommerce');
        const app = express();
        app.use(express.json());
        app.use(corsHandler);
        app.use('/api', productRoutes);
        app.listen(3000, () => {
            console.log('Server has started and is running on port http://localhost:3000');
        });
    } catch (error) {
            console.log('Error connecting to the database', error);
    }
};

startServer();

