//importaciones

//acciones
const save = (req, res) => {

    return res.status(200).json({
        status: 200,
        message: "accion para guardar articulo"
    });
}

const list = (req, res) => {

    return res.status(200).json({
        status: 200,
        message: "accion para listar los articulos"
    });
}

const detail = (req, res) => {

    return res.status(200).json({
        status: 200,
        message: "accion para mostrar solo un articulo"
    });
}

const generate = (req, res) => {

    return res.status(200).json({
        status: 200,
        message: "accion para generar con IA un articulo"
    });
}

const update = (req, res) => {

    return res.status(200).json({
        status: 200,
        message: "accion para actualizar el articulo"
    });
}

const remove = (req, res) => {

    return res.status(200).json({
        status: 200,
        message: "accion para eliminar un articulo"
    });
}

const byUser = (req, res) => {

    return res.status(200).json({
        status: 200,
        message: "accion para sacar articulos creados por un usuario"
    });
}

const search = (req, res) => {

    return res.status(200).json({
        status: 200,
        message: "accion para buscar articulos"
    });
}

const upload = (req, res) => {

    return res.status(200).json({
        status: 200,
        message: "accion para subir imagen a un articulo"
    });
}

const poster = (req, res) => {

    return res.status(200).json({
        status: 200,
        message: "accion para la imagen del articulo"
    });
}

//exportaciones
module.exports = {
    save,
    list,
    detail,
    generate,
    update,
    remove,
    byUser,
    search,
    upload,
    poster
}