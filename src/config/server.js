require("dotenv").config()

const mongoose = require('mongoose');
const app = require("../app")

const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Conectado a mongoDB")

        app.listen(process.env.PORT, () => {
            console.log(`Servidor escuchando en http://localhost:${process.env.PORT}`);
            
        })
    } catch (error) {
        console.error("Error al iniciar el servidor")
        process.exit(1)
    }
}

startServer();