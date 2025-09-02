//importar dependencias 
const express = require("express");
const cors = require("cors");
const connection = require("./database/connection");

//conectar a la bd

connection();

//crear servidor node
const app = express();
const port = 3907;

//configurar cors
app.use(cors());

//convertir los datos del body a objetos de js
app.use(express.json());

app.use(express.urlencoded({extended: true}));

//cargar configuracion de rutas

const userRoutes = require("./routes/user");
const articleRoutes = require("./routes/article");

app.use("/api/user", userRoutes);
app.use("/api/article", articleRoutes);

//poner el servidor a escuchar peticiones http


app.listen(port, ()=>{
    console.log("servidor de node escuchando en el puerto: "+ port);
})

