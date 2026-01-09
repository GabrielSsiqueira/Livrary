const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function (req, file, cb){
        if(file.filename === 'imagem'){
            cb(null, path.resolve(__dirname, '../../uploads/livros/img'));
        } else if(file.filename === 'arquivo_pdf') {
            cb(null, path.resolve(__dirname, '../../uploads/livros/pdfs'));
        }
       
    },
    filename: function(req, file, cb){
        const ext = path.extname(file.originalname);
        const nome = Date.now() + '-' + Math.random().toString(36).substring(2);
        cb(null, nome + ext);
    }
});

const uploadLivro = multer({ storage });

module.exports = uploadLivro;