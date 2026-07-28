const { Router } = require('express');
const { listarAlunos } = require('../controller/alunoController');

const router = Router();

router.get('/listar', listarAlunos);

module.exports = router;
