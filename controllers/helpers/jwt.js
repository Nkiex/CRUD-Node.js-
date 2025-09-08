//importar dependencias

const jwt = require("jsonwebtoken");
const { avatar } = require("../user");

//clave secreta

const secret = "clave-de-mi-backend-nodejs";

//crear funcion para crear el token

const createToken = (user) => {

    let now = Math.floor(Date.now() / 1000);
    let expiration = now + (60 * 60 * 24 * 30); // 30 dias

    const payload = {
        id: user._id,
        name: user.name,
        surname: user.surname,
        nick: user.nick,
        email: user.email,
        bio: user.bio,
        avatar: user.avatar,
        iat: now,
        exp: expiration
    };
    
    return jwt.encode(payload, secret);
}

//exportar la funcion

module.exports = {
    createToken,
    secret
}