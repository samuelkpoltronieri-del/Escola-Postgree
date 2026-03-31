const express = require('express');
const router = express.Router();
const cursoController = require('../controllers/cursoController');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /cursos - Listar todos os cursos
router.get('/', cursoController.listarTodos);

// GET /cursos/nome/:nome - Buscar por nome
router.get('/nome/:nome', cursoController.buscarPornome);

// GET /cursos/:id - Buscar curso específico por ID
router.get('/:id', cursoController.buscarPorId);

// POST /cursos - Criar novo curso
router.post('/', cursoController.criar);

// PUT /cursos/:id - Atualizar curso completo
router.put('/:id', cursoController.atualizar);

// DELETE /cursos/:id - Deletar curso
router.delete('/:id', cursoController.deletar);

module.exports = router;