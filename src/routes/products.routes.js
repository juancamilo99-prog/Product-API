const express = require('express');
const upload = require("../middleware/uploadFiles");
const { getProducts, getProductsById, createProduct, updateProduct, addProductImages, deleteProducImage, deleteProduct } = require('../controller/products.controller');



const router = express.Router();

router.get("/", getProducts)
router.get("/:id", getProductsById)
//acepta hasta 10 imagenes a la vez
router.post("/", upload.array("images", 10), createProduct)
router.put("/:id", upload.array("images", 10), updateProduct)
router.patch("/:id/images", upload.array("images", 10), addProductImages)
router.delete("/:id/images/:imageId", deleteProducImage)
router.delete("/:id", deleteProduct)

module.exports = router;