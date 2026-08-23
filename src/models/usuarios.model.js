// Simulação de persistência em memória (MVP)
let usuarios = [
  { id: 1, nome: 'Pedro Gois', email: 'pedro.gois@email.com' },
  { id: 2, nome: 'Thiago Henrique', email: 'thiago.henrique@email.com' }
];

let proximoId = 3;

export function listarTodos() {
  return usuarios;
}

export function buscarPorId(id) {
  return usuarios.find((usuario) => usuario.id === id);
}

export function buscarPorEmail(email) {
  return usuarios.find((usuario) => usuario.email === email.toLowerCase());
}

export function inserir(dados) {
  const novoUsuario = {
    id: proximoId++,
    nome: dados.nome,
    email: dados.email,
    criadoEm: new Date().toISOString()
  };
  usuarios.push(novoUsuario);
  return novoUsuario;
}

export function atualizar(id, dados) {
  const indice = usuarios.findIndex((usuario) => usuario.id === id);
  if (indice === -1) return null;

  usuarios[indice] = {
    ...usuarios[indice],
    nome: dados.nome,
    email: dados.email,
    atualizadoEm: new Date().toISOString()
  };
  return usuarios[indice];
}

export function remover(id) {
  const indice = usuarios.findIndex((usuario) => usuario.id === id);
  if (indice === -1) return null;

  const [removido] = usuarios.splice(indice, 1);
  return removido;
}