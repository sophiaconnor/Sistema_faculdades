const conteudosService = require('./conteudos.service');

// Tipos que aparecem no calendário de prazos (notícia fica de fora: a data dela é a da publicação)
const TIPOS_DO_CALENDARIO = ['bolsa', 'projeto', 'evento'];

function formatarData(data) {
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${data.getFullYear()}-${mes}-${dia}`;
}

function dataHoje() {
  return formatarData(new Date());
}

// Confere se o texto está no formato AAAA-MM-DD e se é uma data que existe.
// Só olhar o formato não basta: o JavaScript converte "2026-02-30" para 02/03 sozinho.
function dataValida(texto) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    return false;
  }

  const [ano, mes, dia] = texto.split('-').map(Number);
  const data = new Date(ano, mes - 1, dia);

  return (
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia
  );
}

// Domingo e sábado da semana que contém a data informada
function intervaloDaSemana(dataTexto) {
  const [ano, mes, dia] = dataTexto.split('-').map(Number);
  const data = new Date(ano, mes - 1, dia);

  // getDay() vai de 0 (domingo) a 6 (sábado): voltar esse tanto de dias leva ao domingo
  const domingo = new Date(ano, mes - 1, dia - data.getDay());
  const sabado = new Date(domingo.getFullYear(), domingo.getMonth(), domingo.getDate() + 6);

  return { inicio: formatarData(domingo), fim: formatarData(sabado) };
}

// Itens da semana da data informada (ou da semana atual, se nenhuma data for passada)
function buscarSemana(dataTexto = dataHoje()) {
  const { inicio, fim } = intervaloDaSemana(dataTexto);

  const itens = conteudosService
    .listar()
    .filter(
      (item) =>
        TIPOS_DO_CALENDARIO.includes(item.tipo) &&
        item.data >= inicio &&
        item.data <= fim
    )
    .sort(
      (a, b) =>
        a.data.localeCompare(b.data) || a.horario.localeCompare(b.horario)
    );

  return { inicio, fim, itens };
}

module.exports = { dataValida, buscarSemana };
