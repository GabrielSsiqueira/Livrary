const { Categoria } = require('../models');

module.exports = {
    async listar(req, res) {
        try{
            const categorias = await Categoria.findAll();
            res.json(categorias);
        }catch(error){
            res.status(500).json({error: 'Error ao listar categorias'});
        }
    },

    async criar(req, res) {
        try{
            const { titulo, descricao } = req.body;

            if(!titulo){
                return  res.status(400).json({error: 'titulo é obrigatorio'});
            }

            const imagem = req.file ? `/uploads/categorias/${req.file.filename}` : null;

            const categoria = await Categoria.create({ titulo, descricao, imagem });
            res.status(201).json(categoria);
        }catch(error){
            res.status(404).json({error: 'Error ao criar categoria'});
        }
    }
}