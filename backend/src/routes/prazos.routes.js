const express = require('express');
const controller = require('../controllers/prazos.controller');

const router = express.Router();

// GET /api/prazos?semana=AAAA-MM-DD
router.get('/', controller.listar);

module.exports = router;
