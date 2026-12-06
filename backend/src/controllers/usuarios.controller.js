// Perfil fixo de demonstração: o site não tem login, então todo visitante vê o mesmo perfil
const perfil = {
  nome: 'Ronald Richards',
  email: 'ronald@alu.ufc.br',
  curso: 'Sistemas de Informação',
};

// GET /api/usuarios/me
function me(req, res) {
  try {
    res.json(perfil);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao carregar o perfil' });
  }
}

module.exports = { me };
