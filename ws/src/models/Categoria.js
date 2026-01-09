const { DataTypes } = require('sequelize');
const sequelize = require('../database/db');

const Categoria = sequelize.define('Categoria', {
    titulo: DataTypes.STRING,
    descricao: DataTypes.TEXT,
    imagem: DataTypes.STRING,
});

module.exports = Categoria;