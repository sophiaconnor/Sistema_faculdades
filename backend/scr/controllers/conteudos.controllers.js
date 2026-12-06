const service = require('../services/conteudos.service');

// GET /api/conteudos?tipo=bolsa&instituicao=UFC&busca=pesquisa
function listar(req, res) {
  try {
    const { tipo, instituicao, busca } = req.query;
    res.json(service.listar({ tipo, instituicao, busca }));
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao carregar os conteúdos' });
  }
}

// GET /api/conteudos/encerrando?dias=7&instituicao=UFC
function encerrando(req, res) {
  try {
    const dias = Number(req.query.dias) || 7;
    res.json(service.encerrando(dias, req.query.instituicao));
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao carregar os prazos' });
  }
}

// GET /api/conteudos/:id
function detalhe(req, res) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ erro: 'ID inválido' });
    }

    const item = service.buscarPorId(id);

    if (!item) {
      return res.status(404).json({ erro: 'Conteúdo não encontrado' });
    }

    res.json(item);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao carregar o conteúdo' });
  }
}

module.exports = { listar, encerrando, detalhe };