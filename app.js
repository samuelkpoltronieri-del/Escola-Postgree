// ============================================================
// APP.JS - Arquivo Principal da Aplicação (PostgreSQL)
// ============================================================

// Importar o Express
const express = require('express');
const app = express();

// Usar a porta do .env ou 3000 como padrão
const PORT = process.env.PORT || 3000;

// ============================================================
// MIDDLEWARES 
// ============================================================

// Middleware para processar JSON no body das requisições
app.use(express.json());

// ============================================================
// IMPORTAR ROTAS
// ============================================================

// Importando as rotas baseadas na sua estrutura de pastas (src/routes/...)
const alunoRoutes = require('./src/routes/alunoRoutes');
const cursoRoutes = require('./src/routes/cursoRoutes');
const turmaRoutes = require('./src/routes/turmaRoutes');

// ============================================================
// REGISTRAR ROTAS
// ============================================================

// Definindo os caminhos principais para cada conjunto de rotas
app.use('/alunos', alunoRoutes);
app.use('/cursos', cursoRoutes);
app.use('/turmas', turmaRoutes);

// ============================================================
// ROTA RAIZ (Boas-vindas)
// ============================================================

app.get('/', (req, res) => {
  res.json({ 
    mensagem: 'API da Faculdade com PostgreSQL - Bem-vindo!',
    versao: '1.0',
    banco: 'PostgreSQL'
  });
});

// ============================================================
// INICIAR O SERVIDOR
// ============================================================

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 Servidor rodando!');
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`💾 Banco de Dados: PostgreSQL`);
  console.log(`🏗️  Arquitetura: MVC (Model-View-Controller)`);
  console.log('='.repeat(50));
  console.log('📋 Rotas principais disponíveis:');
  console.log(`   Alunos: http://localhost:${PORT}/alunos`);
  console.log(`   Cursos: http://localhost:${PORT}/cursos`);
  console.log(`   Turmas: http://localhost:${PORT}/turmas`);
  console.log('='.repeat(50));
});