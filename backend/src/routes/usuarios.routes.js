const express = require('express');
const controller = require('../controllers/usuarios.controller');

const router = express.Router();

// GET /api/usuarios/me
router.get('/me', controller.me);

module.exports = router;
