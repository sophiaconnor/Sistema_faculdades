const conteudosService = require('./conteudos.service');

// Guarda os salvos na memória do servidor (somem quando o servidor reinicia).
// Chave: ID do visitante. Valor: Set com os IDs dos conteúdos salvos,
// que mantém a ordem em que foram adicionados e não aceita repetidos.
const salvosPorVisitante = new Map();

// Lista os conteúdos completos salvos pelo visitante, na ordem em que foram salvos
function listar(visitanteId) {
  const ids = salvosPorVisitante.get(visitanteId);

  if (!ids) {
    return [];
  }

  return [...ids]
    .map((id) => conteudosService.buscarPorId(id))
    .filter(Boolean);
}

// Salva um conteúdo. Devolve true se salvou agora e false se já estava salvo.
function salvar(visitanteId, conteudoId) {
  if (!salvosPorVisitante.has(visitanteId)) {
    salvosPorVisitante.set(visitanteId, new Set());
  }

  const ids = salvosPorVisitante.get(visitanteId);

  if (ids.has(conteudoId)) {
    return false;
  }

  ids.add(conteudoId);
  return true;
}

// Remove um conteúdo dos salvos. Se não estava salvo, não faz nada.
function remover(visitanteId, conteudoId) {
  const ids = salvosPorVisitante.get(visitanteId);

  if (ids) {
    ids.delete(conteudoId);
  }
}

module.exports = { listar, salvar, remover };
