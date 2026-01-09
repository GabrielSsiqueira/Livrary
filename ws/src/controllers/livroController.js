const { Livro } = require('../models');

module.exports = {
    async listar(req, res) {
        try{
            const livros = await Livro.findAll();
            res.json(livros);
        }catch(error){
            res.status(500).json({error: 'Error ao listar livros'});
        }
    },

    async criar(req, res) {
        try{
            const { titulo, descricao, autor, preco, categoria_id } = req.body;

            if(!titulo || !descricao || !autor || !preco || !categoria_id ){
                return  res.status(400).json({error: 'dados incompletos'});
            }

            const imagem = req.files['imagem'] ? `/uploads/livros/img/${req.files[0].filename}` : null;

            const arquivo_pdf =  req.files['arquivo_pdf'] ? `/uploads/livros/pdfs/${req.files[0].filename}` : null;


            const livro = await Livro.create({ titulo, descricao,autor, preco,imagem, arquivo_pdf });
            res.status(201).json(livro);
        }catch(error){
            res.status(404).json({error: 'Error ao criar livro'});
        }
    }
}