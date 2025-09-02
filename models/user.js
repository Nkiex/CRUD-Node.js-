// Importamos desde mongoose:
// - Schema: para definir la estructura de los datos.
// - model: para crear el modelo y poder usarlo en la base de datos.
const { Schema, model } = require("mongoose");

// Definimos cómo serán los datos de un usuario.
const UserSchema = Schema({
    // Nombre del usuario. Es texto y obligatorio.
    name: { type: String, required: true },

    // Apellido del usuario. También texto y obligatorio.
    surname: { type: String, required: true },

    // Apodo o nombre de usuario. Texto y obligatorio.
    nick: { type: String, required: true },

    // Correo electrónico. Texto y obligatorio.
    email: { type: String, required: true },

    // Imagen de perfil. Si no se pone una, se usa "default.png".
    avatar: { type: String, default: "default.png" },

    // Biografía o descripción. Es opcional.
    bio: { type: String },

    // Contraseña. Texto y obligatorio.
    password: { type: String, required: true },

    // Fecha de creación. Se guarda automáticamente la fecha y hora actuales.
    created_at: { type: Date, default: Date.now }
});

// Exportamos el modelo "User".
// MongoDB guardará los datos en la colección "users".
module.exports = model('User', UserSchema, "users");
