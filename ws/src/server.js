const express = require('express');
const sequelize = require('./database/db');
const path = require('path');

require('./models');


const app = express()

app.use(express.json())

app.use('/uploads', express.static(path.resolve(__dirname, '../uploads')));

const  livroRoutes = require('./routes/livro.routes');
const  categoriaRoutes = require('./routes/categoria.routes');

app.use('/api/livros', livroRoutes);
app.use('/api/categoria', categoriaRoutes);

// conexão com o banco

async function startServer() {
    try{
        await sequelize.authenticate();
        console.log('Banco conectado');

        await sequelize.sync();
        console.log('Tabelas Sicronizadas');


        app.listen(3000, () => {
            console.log('Servidor rodado na porta 3000');
        })
    } catch(error){
        console.error('Erro ao iniciar servidor', error);
    }
}

startServer();
