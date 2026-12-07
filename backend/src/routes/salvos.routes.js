const express = require('express');
const controller = require('../controllers/salvos.controller');

const router = express.Router();

// GET /api/salvos
router.get('/', controller.listar);

// POST /api/salvos/:conteudoId
router.post('/:conteudoId', controller.salvar);

// DELETE /api/salvos/:conteudoId
router.delete('/:conteudoId', controller.remover);

module.exports = router;
