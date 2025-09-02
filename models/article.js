// Importamos de Mongoose:
// - Schema: para definir la forma que tendrán los datos.
// - model: para crear el modelo que usaremos en la base de datos.
const { Schema, model } = require("mongoose");

// Creamos el esquema de un artículo, que define cómo se guardará en la base de datos.
const ArticleSchema = Schema({
    // Título del artículo. Es texto y obligatorio.
    tittle: { type: String, require: true },

    // Contenido del artículo. También es texto y obligatorio.
    content: { type: String, require: true },

    // Usuario que creó el artículo.
    // Se guarda como un ID que hace referencia al modelo "User".
    user: { type: Schema.ObjectId, ref: "User" },

    // Imagen del artículo.
    // Si no se sube ninguna, se usará "default.png" por defecto.
    image: { type: String, default: "default.png" },

    // Fecha en que se creó el artículo.
    // Se guarda automáticamente la fecha y hora actuales.
    created_at: { type: Date, default: Date.now }
});

// Exportamos el modelo "Article".
// MongoDB usará "articles" como nombre de la colección.
module.exports = model("Article", ArticleSchema, "articles");
