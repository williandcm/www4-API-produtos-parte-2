const express = require('express');
const router = express.Router();

const produtoRoutes = require('./produtoRoutes');
const usuarioRoutes = require('./usuarioRoutes');
const categoriaRoutes = require('./categoriaRoutes');
// Associa o prefixo /produtos ao arquivo produtoRoutes
router.use('/produtos', produtoRoutes);
router.use('/usuario', usuarioRoutes);
router.use('/categorias', categoriaRoutes);
// Associação com a rota /usuario
module.exports = router;