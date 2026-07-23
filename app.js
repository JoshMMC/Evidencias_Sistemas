//llamando librerias al proyecto
import mongoose from "mongoose";// conectar vas de datos
import cors from "cors"; //dar seguridad al proyecto
import dotenv from "dotenv";// sirve para que funcione el doc .env
import express from "express";// libreria para crear servidores



const app = express(); //creando servidor local 

app.get("/hola" , (req, res)=>{
   res.send("hola esta es mi primer ventana") 
})

app.get("/utma", (req, res)=>{
res.send ("YA VAMONOS")
})


app.listen(4000, () => {
    console.log("se escucha el servidor")
})

