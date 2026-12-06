const fs = require('fs');
const path = require('path');

const caminhoArquivo = path.join(__dirname, '../data/conteudos.json');

function lerConteudos() {
  const texto = fs.readFileSync(caminhoArquivo, 'utf-8');
  return JSON.parse(texto);
}

// Deixa o texto minúsculo e sem acento, para a busca achar "extensao" ao procurar "extensão"
function normalizar(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function formatarData(data) {
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${data.getFullYear()}-${mes}-${dia}`;
}

function dataHoje() {
  return formatarData(new Date());
}

function somarDias(dataTexto, dias) {
  const [ano, mes, dia] = dataTexto.split('-').map(Number);
  return formatarData(new Date(ano, mes - 1, dia + dias));
}

// Lista com filtros opcionais: tipo, instituicao e busca
function listar({ tipo, instituicao, busca } = {}) {
  let resultado = lerConteudos();

  if (tipo) {
    resultado = resultado.filter((item) => item.tipo === tipo);
  }

  if (instituicao) {
    resultado = resultado.filter(
      (item) => item.instituicao.toLowerCase() === instituicao.toLowerCase()
    );
  }

  if (busca) {
    const termo = normalizar(busca);
    resultado = resultado.filter((item) =>
      normalizar(`${item.titulo} ${item.descricao} ${item.categoria}`).includes(termo)
    );
  }

  return resultado;
}

// Bolsas e projetos com prazo nos próximos "dias" dias, do mais próximo ao mais distante
function encerrando(dias = 7, instituicao) {
  const hoje = dataHoje();
  const limite = somarDias(hoje, dias);

  return listar({ instituicao })
    .filter(
      (item) =>
        (item.tipo === 'bolsa' || item.tipo === 'projeto') &&
        item.data >= hoje &&
        item.data <= limite
    )
    .sort((a, b) => a.data.localeCompare(b.data));
}

function buscarPorId(id) {
  return lerConteudos().find((item) => item.id === id);
}

module.exports = { listar, encerrando, buscarPorId };