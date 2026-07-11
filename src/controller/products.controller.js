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

const createProduct = async(req,res) => {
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

//actualizar producto

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params
        const { title, description } = req.body

        const product = await Product.findById(id);

        if(!product){
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        if(title !== undefined) product.title = title
        if(description !== undefined) product.description = description

        if(req.files && req.files.length > 0){
            await deleteManyImages(product.images)
            const upload_images = mapUploadFiles(req.files)
            product.images = upload_images
        }

        await product.save()

        return res.status(200).json(product)
    } catch (error) {
        return res.status(500).json({
            message: "Error al actualizar el producto"
        })
    }
}
//agregar imagen nueva del producto sin eliminar las anteriores

const addProductImages = async(req,res) => {
    try {
        const { id } = req.params
        const product = await Product.findById(id)

        if(!product){
            return res.status(404).json({
                message: "Producto no encontrado"
            })
        }

        if(!req.files || req.files.length === 0){
            return res.status(400).json({
                message: "No se han enviado imagenes"
            })
        }

        const upload_images = mapUploadFiles(req.files)
        product.images.push(...upload_images);
        await product.save();
        return res.status(200).json(product)
    } catch (error) {
        return res.status(500).json({
            message: "Error al añadir imagenes"
        })
    }
}

//borra una imagen concreta

const deleteProducImage = async(req,res) => {
    try {
        const { id, imageId} = req.params
        const product = await Product.findById(id)

        if(!product){
            return res.status(400).json({
                message: "Producto no encontrado"
            })
        }

        const imageToDelete = product.images.id(imageId)

        if(! imageToDelete){
            return res.status(404).json({
                message: "Imagen no encontrada"
            })
        }

        await deleteManyImages([imageToDelete])
        product.images.pull(imageId)
        await product.save();

        return res.status(200).json({
            message: "Imagen eliminada correctamente",
            product
        })
    } catch (error) {
        return res.status(500).json({ message: "Error al eliminar la imagen" })
    }
}

//borra producto completo y tambhien sus imagenes

const deleteProduct = async(req, res) => {
    try {
        const { id } = req.params
        const product = await Product.findById(id)

        if(!product){
            return res.status(404).json({
                message: "Producto no encontrado"
            })
        }

        await deleteManyImages(product.images)
        await Product.findByIdAndDelete(id)

        return res.status(200).json({
            message: "Producto e imagenes eliminados correctamente"
        })
    } catch (error) {
        return res.status(500).json({ message: "Error al eliminar el producto" })
    }
}


module.exports = {
    getProducts,
    getProductsById,
    createProduct,
    updateProduct,
    addProductImages,
    deleteProducImage,
    deleteProduct
}