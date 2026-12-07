const salvosService = require('../services/salvos.service');
const conteudosService = require('../services/conteudos.service');

// Lê o ID do visitante no cabeçalho x-visitante-id (devolve null se faltar ou vier vazio)
function lerVisitanteId(req) {
  const id = req.get('x-visitante-id');
  return id && id.trim() ? id.trim() : null;
}

// GET /api/salvos
function listar(req, res) {
  try {
    const visitanteId = lerVisitanteId(req);

    if (!visitanteId) {
      return res.status(400).json({ erro: 'Cabeçalho x-visitante-id é obrigatório' });
    }

    res.json(salvosService.listar(visitanteId));
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao carregar os salvos' });
  }
}

// POST /api/salvos/:conteudoId
function salvar(req, res) {
  try {
    const visitanteId = lerVisitanteId(req);

    if (!visitanteId) {
      return res.status(400).json({ erro: 'Cabeçalho x-visitante-id é obrigatório' });
    }

    const conteudoId = Number(req.params.conteudoId);

    if (Number.isNaN(conteudoId)) {
      return res.status(400).json({ erro: 'ID inválido' });
    }

    const item = conteudosService.buscarPorId(conteudoId);

    if (!item) {
      return res.status(404).json({ erro: 'Conteúdo não encontrado' });
    }

    const salvouAgora = salvosService.salvar(visitanteId, conteudoId);

    // 201 quando salvou agora; 200 quando já estava salvo (não é erro)
    res.status(salvouAgora ? 201 : 200).json(item);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao salvar o conteúdo' });
  }
}

// DELETE /api/salvos/:conteudoId
function remover(req, res) {
  try {
    const visitanteId = lerVisitanteId(req);

    if (!visitanteId) {
      return res.status(400).json({ erro: 'Cabeçalho x-visitante-id é obrigatório' });
    }

    const conteudoId = Number(req.params.conteudoId);

    if (Number.isNaN(conteudoId)) {
      return res.status(400).json({ erro: 'ID inválido' });
    }

    // Se o item não estava salvo, também responde 200: o resultado final é o mesmo
    salvosService.remover(visitanteId, conteudoId);

    res.json({ mensagem: 'Removido dos salvos' });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao remover o conteúdo dos salvos' });
  }
}

module.exports = { listar, salvar, remover };
