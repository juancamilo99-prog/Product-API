const mongoose = require('mongoose');

//modelo de la imagen
const imageSchema = new mongoose.Schema(
    {
        url: {
            type: String,
            required: true
        },
        publicId: {
            type: String,
            required: true
        }
    },
    {
        _id: true,
        timestamps: false
    }
);

//modelo del producto

const producSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim:true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        images: [imageSchema] // importamos el modelo imagenSchema
    },
    {
        timestamps: true
    }
);

const Product = mongoose.model("Product", producSchema);

module.exports = Product;