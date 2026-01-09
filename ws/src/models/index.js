const User = require('./User');
const Livro = require('./Livro');
const Categoria = require('./Categoria');
const Biblioteca = require('./Biblioteca');

User.belongsToMany(Livro, { through: Biblioteca, foreighKey: 'user_id'});
Livro.belongsToMany(User, { through: Biblioteca, foreighKey: 'livro_id'});

Biblioteca.belongsTo(User, {foreignKey: 'user_id'});
Biblioteca.belongsTo(Livro, {foreignKey: 'livro_id'});

Categoria.hasMany(Livro, { foreighKey: 'categoria_id'});
Livro.hasMany(Categoria, { foreighKey: 'categoria_id'});

module.exports = { User, Livro, Biblioteca, Categoria }