const express = require('express');
const router = express.Router();
const alunoController = require('../controllers/alunoController');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /alunos - Listar todos os alunos
router.get('/', alunoController.listarTodos);

// GET /alunos/nome/:nome - Buscar por nome
router.get('/nome/:nome', alunoController.buscarPornome);

// GET /alunos/:rm - Buscar aluno específico por RM
router.get('/:rm', alunoController.buscarPorRm);

// POST /alunos - Criar novo aluno
router.post('/', alunoController.criar);

// PUT /alunos/:rm - Atualizar aluno completo
router.put('/:rm', alunoController.atualizar);

// DELETE /alunos/:rm - Deletar aluno
router.delete('/:rm', alunoController.deletar);

module.exports = router;