// Importar o pool de conexões do PostgreSQL
const pool = require('../config/database');

// ============================================================
// FUNÇÃO: listarTodos
// ============================================================
async function listarTodos() {
  const result = await pool.query(
    'SELECT * FROM cursos ORDER BY idc'
  );
  return result.rows;
}

// ============================================================
// FUNÇÃO: buscarPorId
// ============================================================
async function buscarPorId(id) {
  const result = await pool.query(
    'SELECT * FROM cursos WHERE idc = $1',
    [id]
  );
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: criar
// ============================================================
async function criar(dados) {
  const { nomec, data_abertura, coordenador } = dados;
  
  const sql = `
    INSERT INTO cursos (nomec, data_abertura, coordenador)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  
  const result = await pool.query(sql, [nomec, data_abertura, coordenador]);
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: atualizar
// ============================================================
async function atualizar(id, dados) {
  const { nomec, data_abertura, coordenador } = dados;
  
  const sql = `
    UPDATE cursos
    SET nomec = $1, data_abertura = $2, coordenador = $3
    WHERE idc = $4
    RETURNING *
  `;
  
  const result = await pool.query(sql, [nomec, data_abertura, coordenador, id]);
  return result.rows[0] || null;
}

// ============================================================
// FUNÇÃO: deletar
// ============================================================
async function deletar(id) {
  const result = await pool.query(
    'DELETE FROM cursos WHERE idc = $1',
    [id]
  );
  return result.rowCount > 0;
}

// ============================================================
// FUNÇÃO: buscarPornome
// ============================================================
async function buscarPornome(nome) {
  const sql = 'SELECT * FROM cursos WHERE nomec ILIKE $1';
  
  const result = await pool.query(
    sql,
    [`%${nome}%`]
  );
  
  return result.rows;
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPornome
};