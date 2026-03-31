const express = require('express');
const router = express.Router();
const turmaController = require('../controllers/turmaController');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /turmas - Listar todas as turmas
router.get('/', turmaController.listarTodos);

// GET /turmas/nome/:nome - Buscar por nome
router.get('/nome/:nome', turmaController.buscarPornome);

// GET /turmas/:id - Buscar turma específica por ID
router.get('/:id', turmaController.buscarPorId);

// POST /turmas - Criar nova turma
router.post('/', turmaController.criar);

// PUT /turmas/:id - Atualizar turma completa
router.put('/:id', turmaController.atualizar);

// DELETE /turmas/:id - Deletar turma
router.delete('/:id', turmaController.deletar);

module.exports = router;