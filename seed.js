const mongoose = require('mongoose');
const Product = require("./models/Product");
const products = require("./data/products");

const seed = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/ecommerce");
        console.log("Connected to MongoDB");

        await Product.deleteMany();
        console.log("Cleared existing products");

        await Product.insertMany(products);
        console.log(`Seeded ${products.length} products`);

        await mongoose.disconnect();
        console.log("Done");
        process.exit(0);
    } catch (err) {
        console.error("Seeding failed:", err);
        process.exit(1);
    }
};

seed();