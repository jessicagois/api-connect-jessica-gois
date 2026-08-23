import * as usuariosModel from '../models/usuarios.model.js';

// GET /usuarios  -> lista todos os usuários
export function listar(req, res) {
  const usuarios = usuariosModel.listarTodos();

  return res.status(200).json({
    data: usuarios,
    total: usuarios.length
  });
}

// GET /usuarios/:id  -> busca um usuário específico
export function buscarPorId(req, res) {
  const usuario = usuariosModel.buscarPorId(req.params.id);

  if (!usuario) {
    return res.status(404).json({
      error: {
        codigo: 404,
        mensagem: `Usuário com id ${req.params.id} não encontrado.`
      }
    });
  }

  return res.status(200).json({ data: usuario });
}

// POST /usuarios  -> cadastra um novo usuário
export function cadastrar(req, res) {
  const { nome, email } = req.body;

  // Regra de negócio: o e-mail não pode se repetir na base
  if (usuariosModel.buscarPorEmail(email)) {
    return res.status(409).json({
      error: {
        codigo: 409,
        mensagem: 'Conflito ao cadastrar usuário.',
        detalhes: ['O e-mail informado já está cadastrado.']
      }
    });
  }

  const novoUsuario = usuariosModel.inserir({ nome, email });

  return res.status(201).json({
    data: novoUsuario,
    mensagem: 'Usuário cadastrado com sucesso.'
  });
}

// PUT /usuarios/:id  -> atualiza um usuário existente
export function atualizar(req, res) {
  const { nome, email } = req.body;
  const id = req.params.id;

  if (!usuariosModel.buscarPorId(id)) {
    return res.status(404).json({
      error: {
        codigo: 404,
        mensagem: `Usuário com id ${id} não encontrado.`
      }
    });
  }

  // Impede que o novo e-mail já pertença a outro usuário
  const emailEmUso = usuariosModel.buscarPorEmail(email);
  if (emailEmUso && emailEmUso.id !== id) {
    return res.status(409).json({
      error: {
        codigo: 409,
        mensagem: 'Conflito ao atualizar usuário.',
        detalhes: ['O e-mail informado já pertence a outro usuário.']
      }
    });
  }

  const atualizado = usuariosModel.atualizar(id, { nome, email });

  return res.status(200).json({
    data: atualizado,
    mensagem: 'Usuário atualizado com sucesso.'
  });
}

// DELETE /usuarios/:id  -> remove um usuário
export function remover(req, res) {
  const removido = usuariosModel.remover(req.params.id);

  if (!removido) {
    return res.status(404).json({
      error: {
        codigo: 404,
        mensagem: `Usuário com id ${req.params.id} não encontrado.`
      }
    });
  }

  return res.status(200).json({
    data: removido,
    mensagem: 'Usuário removido com sucesso.'
  });
}