const express = require('express');
const router = express.Router();
const categoriaController = require('../controllers/categoriaController');
const uploadCategoria = require('../middlewares/uploadCategoria');

router.get('/', categoriaController.listar);
router.post('/',uploadCategoria.single('imagem'), categoriaController.criar);

module.exports = router;