const service = require('../services/prazos.service');

// GET /api/prazos?semana=2026-12-09
function listar(req, res) {
  try {
    let semana = req.query.semana;

    // ?semana=a&semana=b chega como lista: não é uma data
    if (Array.isArray(semana)) {
      return res.status(400).json({ erro: 'Data inválida. Use AAAA-MM-DD' });
    }

    // Sem o parâmetro (ou vazio) vira texto vazio, e o service usa a semana atual
    semana = (semana || '').trim();

    if (semana && !service.dataValida(semana)) {
      return res.status(400).json({ erro: 'Data inválida. Use AAAA-MM-DD' });
    }

    res.json(service.buscarSemana(semana || undefined));
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao carregar os prazos' });
  }
}

module.exports = { listar };
