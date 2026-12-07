const express = require('express');
const path = require('path');

const conteudosRoutes = require('./routes/conteudos.routes');
const usuariosRoutes = require('./routes/usuarios.routes');
const salvosRoutes = require('./routes/salvos.routes');
const prazosRoutes = require('./routes/prazos.routes');

const app = express();

// Permite ler JSON enviado pelo front
app.use(express.json());

// Rotas da API (todas começam com /api)
app.use('/api/conteudos', conteudosRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/salvos', salvosRoutes);
app.use('/api/prazos', prazosRoutes);

// Rota /api desconhecida: responde no formato de erro combinado
app.use('/api', (req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

// Entrega as páginas da pasta frontend/ (index.html, css, js...)
app.use(express.static(path.join(__dirname, '../../frontend')));

module.exports = app;
