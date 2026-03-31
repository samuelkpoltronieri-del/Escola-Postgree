// Importar o pool de conexões do PostgreSQL
const pool = require('../config/database');

// ============================================================
// FUNÇÃO: listarTodos
// DESCRIÇÃO: Retorna todas as turmas do banco
// RETORNO: Promise com array de turmas
// ============================================================
async function listarTodos() {
  const result = await pool.query(
    'SELECT * FROM turmas ORDER BY idt'
  );
  return result.rows;
}

// ============================================================
// FUNÇÃO: buscarPorId
// DESCRIÇÃO: Busca uma turma específica
// PARÂMETRO: id (número)
// RETORNO: Promise com a turma ou undefined
// ============================================================
async function buscarPorId(id) {
  const result = await pool.query(
    'SELECT * FROM turmas WHERE idt = $1',
    [id]
  );
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: criar
// DESCRIÇÃO: Insere uma nova turma no banco
// PARÂMETRO: dados (objeto)
// RETORNO: Promise com a turma criada (incluindo o ID)
// ============================================================
async function criar(dados) {
  const { nomet, cursoid, qtdalu } = dados;
  
  const sql = `
    INSERT INTO turmas (nomet, cursoid, qtdalu)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  const result = await pool.query(
    sql,
    [nomet, cursoid, qtdalu]
  );
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza todos os dados de uma turma
// PARÂMETROS: id, dados
// RETORNO: Promise com turma atualizada ou null
// ============================================================
async function atualizar(id, dados) {
  const { nomet, cursoid, qtdalu } = dados;
  
  const sql = `
    UPDATE turmas
    SET nomet = $1, cursoid = $2, qtdalu = $3
    WHERE idt = $4
    RETURNING *
  `;
  
  const result = await pool.query(sql,[nomet, cursoid, qtdalu, id]);
  return result.rows[0] || null;
}

// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove uma turma do banco
// PARÂMETRO: id (número)
// RETORNO: Promise com true/false
// ============================================================
async function deletar(id) {
  const result = await pool.query(
    'DELETE FROM turmas WHERE idt = $1',
    [id]
  );
  return result.rowCount > 0;
}

// ============================================================
// FUNÇÃO: buscarPornome
// DESCRIÇÃO: Filtra turmas por nome
// PARÂMETRO: nome (string)
// RETORNO: Promise com array de turmas
// ============================================================
async function buscarPornome(nome) {
  // CORRIGIDO: nome alterado para nomet
  const sql = 'SELECT * FROM turmas WHERE nomet ILIKE $1';
  
  const result = await pool.query(
    sql,
    [`%${nome}%`]
  );
  
  return result.rows;
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPornome
};