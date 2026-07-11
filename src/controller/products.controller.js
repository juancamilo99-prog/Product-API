const Product = require("../model/Product.mode"); // importamos el modelo
const { deleteManyImages } = require("../util/cloudinaryDelete");

const mapUploadFiles = (files = []) => {
    return files.map((file) => ({
        url: file.path,
        publicId: file.filename
    }))
}

//obtener todos los productos
const getProducts = async(req,res) => {
    try {
        const products = await Product.find().sort({ createdAt:-1});
        return res.status(200).json(products);
    } catch (error) {
        return res.status(500).json({
            message: "Error al obtener productos"
        })
    }
}

//obtener producto por id 
const getProductsById = async(req, res) => {
    try {
        const { id } = req.params
        const product = await Product.findById(id);

        if(!product){
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        return res.status(200).json(product)
    } catch (error) {
        return res.status(500).json({
            message: "Error al obtener el producto"
        });
    }
}

//crear producto

const createProductt = async(req,res) => {
    try {
        const { title, description } = req.body
        
        if(!title){
            return res.status(400).json({
                message: "El titulo es obligatorio"
            });
        }
    
        const upload_images = mapUploadFiles(req.files)
    
        const new_product = await Product.create({
            title,
            description,
            images: upload_images
        });
    
        return res.status(201).json(new_product);
    } catch (error) {
        return res.status(500).json({
            message: "Error al crear el producto"
        })
    }
}


