//importar dependencias 
const validate = require("./helpers/validate-user");
//acciones
const register = (req, res) => {

    //recoger los datos de la peticion
    let body = req.body;

    //validar los datos

    try {
        validate(body);

    } catch (error) {
        return res.status(400).json({
            status: "error",
            message: "validacion de usuario no superada",
        });
    }

    //control de usuarios duplicados

    //cifrar la contraseña

    //crear objeto de usuario

    //guardar el usuario en la bd

    //devolver respuesta

    return res.status(200).json({
        status: 200,
        message: "accion para registrar usuario",
        data: body
    });
}

const login = (req, res) => {
    return res.status(200).json({
        status: 200,
        message: "accion para identificar al usuario"
    });
}

const profile = (req, res) => {
    return res.status(200).json({
        status: 200,
        message: "accion para ver los datos del usuario"
    });
}

const update = (req, res) => {
    return res.status(200).json({
        status: 200,
        message: "accion para actualizar y editar usuario"
    });
}

const upload = (req, res) => {
    return res.status(200).json({
        status: 200,
        message: "accion para subir avatar o imagen al usuario"
    });
}

const avatar = (req, res) => {
    return res.status(200).json({
        status: 200,
        message: "accion para sacar la imagen de avatar"
    });
}
//exportaciones
module.exports = {
    register,
    login,
    profile,
    update,
    upload,
    avatar
}