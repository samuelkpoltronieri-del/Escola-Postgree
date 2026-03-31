const alunoModel = require('../models/alunoModel');

async function listarTodos(req, res) {
  try {
    const alunos = await alunoModel.listarTodos();
    res.status(200).json(alunos);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao listar alunos', erro: erro.message });
  }
}

async function buscarPorRm(req, res) {
  try {
    const rm = parseInt(req.params.rm);
    
    if (isNaN(rm)) {
      return res.status(400).json({ mensagem: 'RM inválido' });
    }
    
    const aluno = await alunoModel.buscarPorRm(rm);
    
    if (aluno) {
      res.status(200).json(aluno);
    } else {
      res.status(404).json({ mensagem: `Aluno com RM ${rm} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao buscar aluno', erro: erro.message });
  }
}

async function criar(req, res) {
  try {
    const { nome, email, telefone, rg, turma } = req.body;
  
    if (!nome || !email || !telefone || !rg || !turma) {
      return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios' });
    }
    
    const novoaluno = await alunoModel.criar({ nome, email, telefone, rg, turma });
    res.status(201).json(novoaluno);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao criar aluno', erro: erro.message });
  }
}

async function atualizar(req, res) {
  try {
    const rm = parseInt(req.params.rm);
    const { nome, email, telefone, rg, turma } = req.body;
    
    if (isNaN(rm)) {
      return res.status(400).json({ mensagem: 'RM inválido' });
    }
    if (!nome || !email || !telefone || !rg || !turma) {
      return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios' });
    }
    
    const alunoAtualizado = await alunoModel.atualizar(rm, { nome, email, telefone, rg, turma });
    
    if (alunoAtualizado) {
      res.status(200).json(alunoAtualizado);
    } else {
      res.status(404).json({ mensagem: `Aluno com RM ${rm} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao atualizar aluno', erro: erro.message });
  }
}

async function deletar(req, res) {
  try {
    const rm = parseInt(req.params.rm);
    
    if (isNaN(rm)) {
      return res.status(400).json({ mensagem: 'RM inválido' });
    }
    
    const deletado = await alunoModel.deletar(rm);
    
    if (deletado) {
      res.status(200).json({ mensagem: `Aluno com RM ${rm} removido com sucesso` });
    } else {
      res.status(404).json({ mensagem: `Aluno com RM ${rm} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao deletar aluno', erro: erro.message });
  }
}

async function buscarPornome(req, res) {
  try {
    const { nome } = req.params;
    const alunos = await alunoModel.buscarPornome(nome);
    res.status(200).json(alunos);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao buscar alunos por nome', erro: erro.message });
  }
}

module.exports = {
  listarTodos,
  buscarPorRm,
  criar,
  atualizar,
  deletar,
  buscarPornome
};