//importar dependencias
const express = require("express");
const router = express.Router();

const UserController = require("../controllers/user");

//subida de archivos

//definir rutas

router.post("/register", UserController.register);
router.post("/login", UserController.login);
router.get("/profile/:id", UserController.profile);
router.put("/update", UserController.update);
router.put("/upload/:id", UserController.upload);
router.get("/avatar/:id", UserController.avatar);

//exportar rutas
module.exports = router;