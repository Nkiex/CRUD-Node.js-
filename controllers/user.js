//importar dependencias 
const validate = require("./helpers/validate-user");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("../helpers/jwt");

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
    User.find({
        $or: [
            { email: body.email.toLowerCase() },
            { nick: body.nick.toLowerCase() }
        ]
    }).then(async (users) => {
        if (users && users.length >= 1) {
            return res.status(400).json({
                status: "error",
                message: "usuario duplicado",
            });
        }


        //cifrar la contraseña
        let pwd = await bcrypt.hash(body.password, 10);
        body.password = pwd;

        //crear objeto de usuario
        body.email = body.email.toLowerCase();
        body.nick = body.nick.toLowerCase();
        let user_to_save = new User(body);

        //guardar el usuario en la bd
        user_to_save.save().then((userSaved) => {
            if (!userSaved) {
                return res.status(500).json({
                    status: "error",
                    message: "el usuario no se ha guardado correctamente",
                });
            }

            //quitar la contraseña del objeto
            const userClean = userSaved.toObject();
            delete userClean.password;

            //devolver respuesta
            return res.status(200).json({
                status: "success",
                user: userClean
            });

        }).catch((error) => {
            console.log(error);
            return res.status(500).json({
                status: "error",
                message: "error al guardar el usuario",
            });
        });


    }).catch((error) => {
        console.log(error);

        return res.status(500).json({
            status: "error",
            message: "error en la consulta de usuario duplicado",
            error: err
        });
    });
}

const login = (req, res) => {

    //recoger los datos del body
    let body = req.body;
    //comprobar que lleguen bien
    if (!body.email || !body.password) {
        return res.status(400).json({
            status: "error",
            message: "faltan datos por enviar"
        });
    }
    //comprobar que el usuario exista (email o nick)
    User.findOne({
        email: body.email.toLowerCase()
    }).then(user => {

        //compara la contraseña (bcrypt)
        let pwd = bcrypt.compareSync(body.password, user.password);
        if (!pwd) {
            return res.status(400).json({
                status: "error",
                message: "la contraseña no es correcta"
            });
        }
        //creo el token jwt
        let token = jwt.createToken(user);

        //devuelvo el resultado
        return res.status(200).json({
            status: "success",
            message: "login correcto",
            user: {
                id: user._id,
                name: user.name,
                nick: user.nick,
            },
            token
        });
    }).catch(error => {
        return res.status(500).json({
            status: "error",
            message: "error al buscar al usuario",
            error: error
        });
    }
    )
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