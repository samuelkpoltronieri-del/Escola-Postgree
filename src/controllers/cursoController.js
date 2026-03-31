const cursoModel = require('../models/cursoModel');

async function listarTodos(req, res) {
  try {
    const cursos = await cursoModel.listarTodos();
    res.status(200).json(cursos);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao listar cursos', erro: erro.message });
  }
}

async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }
    
    const curso = await cursoModel.buscarPorId(id);
    
    if (curso) {
      res.status(200).json(curso);
    } else {
      res.status(404).json({ mensagem: `Curso ${id} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao buscar curso', erro: erro.message });
  }
}

async function criar(req, res) {
  try {
    const { nomec, data_abertura, coordenador } = req.body;
  
    if (!nomec || !data_abertura || !coordenador) {
      return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios' });
    }
    
    const novocurso = await cursoModel.criar({ nomec, data_abertura, coordenador });
    res.status(201).json(novocurso);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao criar curso', erro: erro.message });
  }
}

async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nomec, data_abertura, coordenador } = req.body;
    
    if (isNaN(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }
    
    if (!nomec || !data_abertura || !coordenador) {
      return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios' });
    }
    
    const cursoAtualizado = await cursoModel.atualizar(id, { nomec, data_abertura, coordenador });
    
    if (cursoAtualizado) {
      res.status(200).json(cursoAtualizado);
    } else {
      res.status(404).json({ mensagem: `Curso ${id} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao atualizar curso', erro: erro.message });
  }
}

async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }
    
    const deletado = await cursoModel.deletar(id);
    
    if (deletado) {
      res.status(200).json({ mensagem: `Curso ${id} removido com sucesso` });
    } else {
      res.status(404).json({ mensagem: `Curso ${id} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao deletar curso', erro: erro.message });
  }
}

async function buscarPornome(req, res) {
  try {
    const { nome } = req.params;
    const cursos = await cursoModel.buscarPornome(nome);
    res.status(200).json(cursos);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao buscar cursos por nome', erro: erro.message });
  }
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPornome
};