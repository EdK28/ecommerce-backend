const mongoose = require("mongoose");

// Schema and model
const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        price: {
            type: Number,
            required: true,
            trim: true
        },

        category:{
            type: String
        }
    },
); 

module.exports = mongoose.model('Product', productSchema);