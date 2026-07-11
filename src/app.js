const express = require('express');
const productsRoutes = require("./routes/products.routes")
const serverOn = require("./config/server")

const app = express();
app.use(express.json())



app.use("/api/products", productsRoutes)

module.exports = app; 