const Publicacion = require('../models/publicacion.model'); // Traemos los modelos
const publicacionCtrl = {};// objeto que va a contener todas las funciones

// *******************Noticias******************************
// Obtener todas las noticias "RECUPERAR TODAS LAS NOTICIAS"
publicacionCtrl.getNoticias = async (req, res) => {//req es la peticion y res la respuesta, async = sirve para que la funcion sea asincronica (permite usar await = esperar a que termine la operacion)
    try {
        const noticias = await Publicacion.findAll({ where: { tipo: 'noticia', estado: 'aprobado' } });// con el findAll busca dentro de la tabla de publicaciones los datos que coincidan con lo que queremos. Al no poner nada dentro del findAll busca todos los datos
        res.json(noticias);//con el json enviamos la respuesta en formato json
    } catch (error) {
        res.status(500).json({ status: '0', msg: 'Error al obtener las noticias.' }); //con el status enviamos el estado de la respuesta y con el msg enviamos el mensaje de error
    }
};

// *******************Distinciones******************************

publicacionCtrl.getDistinciones = async (req, res) => {
    try {
        const distinciones = await Publicacion.findAll({ where: { tipo: 'distincion', estado: 'aprobado' } });
        res.json(distinciones);
    } catch (error) {
        res.status(500).json({ status: '0', msg: 'Error al obtener las distinciones.' });
    }
};

// *******************Peticiones******************************

publicacionCtrl.getPeticiones = async (req, res) => {
    try {
        const peticiones = await Publicacion.findAll({ where: { estado: 'pendiente' } });
        res.json(peticiones);
    } catch (error) {
        res.status(500).json({ status: '0', msg: 'Error al obtener las peticiones.' });
    }
};

//Dar de alta una peticion "APROBAR PUBLICACION"
publicacionCtrl.aprobarPublicacion = async (req, res) => {
    try {
      const { id } = req.params;
      const publicacion = await Publicacion.findByPk(id);

      if (!publicacion) {
        return res.status(404).json({ message: 'Publicación no encontrada' });
      }

      // Cambiamos el estado de pendiente a aprobado
      publicacion.estado = 'aprobado';
      await publicacion.save();

      return res.status(200).json({ message: 'Publicación aprobada con éxito', publicacion });
    } catch (error) {
      return res.status(500).json({ message: 'Error al aprobar la publicación', error });
    }
  },


// *******************Publicaciones******************************

// Obtener publicaciones por estado "RECUPERAR PUBLICACIONES POR ESTADO"
publicacionCtrl.getPublicacionesById = async (req, res) => {
    try {
        // Buscamos por estados
        const criteria = {}; // criteria son los criterios de busqueda
        if (req.params.id ) { //req.params son los parametros de la ruta y req.query son los parametros de la peticion
            criteria.where = {id:req.params.id};//where es para filtrar los datos, lo que hace es buscar y traer solo los que coincidan con el criterio.
        }
        const publicacion = await Publicacion.findAll(criteria);
        res.status(200).json(publicacion);
    } catch (error) {
        res.status(500).json({ status: '0', msg: 'Error al obtener la publicacion.' });
    }
};

// Crear una nueva publicacion "DAR DE ALTA"
publicacionCtrl.addPublicaciones = async (req, res) => {
    try {
// Sequelize usa .create() para instanciar y guardar en un solo paso
        await Publicacion.create(req.body);
        res.json({ status: '1', msg: 'Publicacion guardada.' });
    } catch (error) {
        res.status(400).json({ status: '0', msg: 'Error procesando operacion.' });
    }
};

// Modificar Publicacion "EDITAR PUBLICACION"
publicacionCtrl.editPublicacion = async (req, res) => {
    try {
        await Publicacion.update(req.body, {
            where: { id: req.params.id }  //req.params.id es el id de la publicacion que se quiere modificar, viene en los parametros de la peticion
        });
        res.json({ status: '1', msg: 'Publicacion updated' });
    } catch (error) {
        res.status(400).json({ status: '0', msg: 'Error procesando la operacion' });
    }
};

// Eliminar una publicacion "ELIMINAR PUBLICACION" forma fisica
publicacionCtrl.deletePublicacion = async (req, res) => {
    try {
// .destroy() elimina el registro que coincida con el ID enviado por parámetro
        await Publicacion.destroy({
            where: { id: req.params.id }
        });
        res.json({ status: '1', msg: 'Publicacion eliminada' });
    } catch (error) {
        res.status(400).json({ status: '0', msg: 'Error procesando la operacion' });
    }
};

module.exports = publicacionCtrl;