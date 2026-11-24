const express = require('express');
const router = express.Router();
const produtoController = require('../Controllers/produtoController');

// Rota POST
// /products/novo
router.post('/novo', produtoController.criarProduto);
router.get('/listar', produtoController.listarProdutos);

// Atualização git professor.
router.get('/listarPorCodigo', produtoController.listarProdutos);
router.get('/listarPorNome', produtoController.listarProdutos);
router.put('/atualizar/:codigo', produtoController.atualizar);
router.delete('/excluir/:codigo', produtoController.excluir);

module.exports = router;
