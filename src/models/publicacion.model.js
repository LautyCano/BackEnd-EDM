const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Publicacion = sequelize.define('Publicacion', {
  titulo: {type: DataTypes.STRING,allowNull: false,},  
  descripcion: {type: DataTypes.TEXT,allowNull: false,},  
  imagen: {type: DataTypes.TEXT,allowNull: false,},  
  diasRestantes: {type: DataTypes.INTEGER,allowNull: false,},  
  tipo: {type: DataTypes.ENUM('noticia', 'distincion'),allowNull: false,},  
  estado: {type: DataTypes.ENUM('pendiente', 'aprobado'),allowNull: false,}
}, {
  tableName: 'publicaciones',
  timestamps: true,
});

module.exports = Publicacion;