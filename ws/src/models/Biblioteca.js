const { DataTypes } = require('sequelize');
const sequelize = require('../database/db');

const Biblioteca = sequelize.define('Biblioteca', {
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    livro_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    progresso: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    pagina_atual: {
        type: DataTypes.INTEGER,
        defaultValue: 1
    },
    baixado: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    ultima_leitura: {
        type: DataTypes.DATE,
    },


});

module.exports = Biblioteca;