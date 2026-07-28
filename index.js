const express = require('express');
const alunosRoutes = require('./routes/routes');

const app = express();

app.set('json spaces', 2);

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensagem: 'API rodando com sucesso!' });
});

// MUDEI AQUI: Tirei o '/alunos' da frente
app.use('/', alunosRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Teste em: http://localhost:${PORT}/listar`);
});
