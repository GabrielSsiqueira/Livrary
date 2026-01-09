const { DataTypes } = require('sequelize');
const sequelize = require('../database/db');

const Livro = sequelize.define('Livro', {
    titulo: DataTypes.STRING,
    descricao: DataTypes.TEXT,
    autor: DataTypes.STRING,
    preco: DataTypes.FLOAT,
    imagem: DataTypes.STRING,
    arquivo_pdf: DataTypes.STRING,
});

module.exports = Livro;