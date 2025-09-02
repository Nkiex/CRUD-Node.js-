// Importamos mongoose para trabajar con MongoDB
const mongoose = require("mongoose");

// Función para conectar con la base de datos
const connection = async () => {
    try {
        // Intentamos conectarnos a la base de datos "bd-blog"
        await mongoose.connect("mongodb://127.0.0.1:27017/bd-blog");

        // Si todo sale bien, mostramos un mensaje en consola
        console.log("Se ha conectado correctamente a bd-blog");
    } catch (error) {
        // Si ocurre un error, lo mostramos en consola
        console.log(error);

        // Y lanzamos un mensaje de error
        throw new Error("No se ha podido conectar a la bd");
    }
}

// Exportamos la función de conexión para usarla en otros archivos
module.exports = connection;
