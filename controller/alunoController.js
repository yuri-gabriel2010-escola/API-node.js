const alunos = require('../data/data.json');

module.exports.listarAlunos = async (req, res) => {
  try {
    return res.status(200).json(alunos);
  } catch (error) {
    console.error('Erro ao listar alunos:', error);
    return res.status(500).json({ erro: 'Erro ao listar alunos' });
  }
};
