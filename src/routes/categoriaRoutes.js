const express = require('express');
const router = express.Router();
const categoriaController = require('../Controllers/categoriaController');

router.post('/novo', categoriaController.criarCategoria);
router.get('/listar', categoriaController.listarCategorias);
router.put('/atualizar/:codigo', categoriaController.atualizar);
router.delete('/excluir/:codigo', categoriaController.excluir);
router.get('/listarPorId', categoriaController.listarPorId);
router.get('/listarPorDescricao', categoriaController.listarDescricao);
module.exports = router;