const express = require('express');
const controller = require('../controllers/conteudos.controller');

const router = express.Router();

router.get('/', controller.listar);

// Esta rota precisa vir ANTES de '/:id', senão "encerrando" seria tratado como um id
router.get('/encerrando', controller.encerrando);

router.get('/:id', controller.detalhe);

module.exports = router;