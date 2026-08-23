// Expressão regular que define o formato válido de e-mail
const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Valida o corpo das requisições de cadastro (POST) e atualização (PUT)
export function validarUsuario(req, res, next) {
  const { nome, email } = req.body;
  const erros = [];

  // Regra 1: o campo nome é obrigatório
  if (nome === undefined || nome === null || String(nome).trim() === '') {
    erros.push("O campo 'nome' é obrigatório.");
  } else if (String(nome).trim().length < 3) {
    erros.push("O campo 'nome' deve conter no mínimo 3 caracteres.");
  }

  // Regra 2: o campo email é obrigatório e precisa ter formato válido
  if (email === undefined || email === null || String(email).trim() === '') {
    erros.push("O campo 'email' é obrigatório.");
  } else if (!FORMATO_EMAIL.test(String(email).trim())) {
    erros.push("O campo 'email' deve conter um endereço válido.");
  }

  // Havendo qualquer erro, interrompe o fluxo e devolve 400 no padrão de erro
  if (erros.length > 0) {
    return res.status(400).json({
      error: {
        codigo: 400,
        mensagem: 'Falha na validação dos dados enviados.',
        detalhes: erros
      }
    });
  }

  // Dados aprovados: normaliza antes de liberar a execução
  req.body.nome = String(nome).trim();
  req.body.email = String(email).trim().toLowerCase();

  return next();
}

// Valida o parâmetro :id das rotas que operam sobre um registro específico
export function validarId(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: {
        codigo: 400,
        mensagem: 'Parâmetro inválido.',
        detalhes: ["O parâmetro 'id' deve ser um número inteiro positivo."]
      }
    });
  }

  req.params.id = id;
  return next();
}