//defino controlador para el manejo de CRUD
const publicacionCtrl = require('../controllers/publicacion.controller');

//creamos el manejador de rutas
const express = require('express');
const router = express.Router();

//definimos las rutas para la gestion de noticias
router.get('/', publicacionCtrl.getNoticias);//muestra las noticias
router.get('/distinciones', publicacionCtrl.getDistinciones);//muestras las distinciones
router.get('/peticiones', publicacionCtrl.getPeticiones);//muestra las peticiones
router.get('/:id', publicacionCtrl.getPublicacionesById);//obtiene la publicacion por id
router.put('/:id', publicacionCtrl.editPublicacion);//modifica una publicacion por el id
router.put('/aprobar/:id', publicacionCtrl.aprobarPublicacion);//aprueba las peticiones cambiando de estado
router.post('/', publicacionCtrl.addPublicaciones);//crea una nueva publicacion
router.delete('/:id', publicacionCtrl.deletePublicacion);//elimina una publicacion
//exportamos el modulo de rutas
module.exports = router;