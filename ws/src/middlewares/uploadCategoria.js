const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function (req, file, cb){
        cb(null, path.resolve(__dirname, '../../uploads/categorias'));
    },
    filename: function(req, file, cb){
        const ext = path.extname(file.originalname);
        const nome = Date.now() + '-' + Math.random().toString(36).substring(2);
        cb(null, nome + ext);
    }
});

const uploadCategoria = multer({ storage });

module.exports = uploadCategoria;