const { DataTypes } = require('sequelize');
const sequelize = require('../database/db');

const User = sequelize.define('User', {
    nome: DataTypes.STRING,
    email: {
        type: DataTypes.STRING,
        unique: true
    },
    tipo: {
        type: DataTypes.ENUM('admin', 'usuario'),
        defaultValue: 'usuario'
    },
    senha_hash: DataTypes.STRING,
});

module.exports = User;