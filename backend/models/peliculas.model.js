import {Schema, model} from "mongoose" ; //traer funciones de mongo 

const Esqueleto = Schema({
    nombrep: String,
    Genero: String,
    precio: Number

})// Estructurade una tabla 

 export const TablaPeliculas = new model("tablapeliculas", Esqueleto )//Creacion

