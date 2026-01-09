const express = require('express');
const router = express.Router();
const livroController = require('../controllers/livroController');
const uploadLivro = require('../middlewares/uploadLivro');

router.get('/', livroController.listar);
router.post('/',uploadLivro.fields([
    {name: 'imagem', maxCount: 1}, 
    {name: 'arquivo_pdf', maxCount: 1}
]), livroController.criar);

module.exports = router;