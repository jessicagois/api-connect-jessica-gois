import express from 'express';
import cors from 'cors';
import usuariosRoutes from './routes/usuarios.routes.js';

const app = express();

// ===== Middlewares globais =====
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== Rota de verificação de status da API =====
app.get('/', (req, res) => {
  res.status(200).json({
    data: { api: 'API Connect', versao: '1.0.0', status: 'online' }
  });
});

// ===== Acoplamento do módulo de rotas de usuários =====
app.use('/usuarios', usuariosRoutes);

// ===== Rota inexistente (404) =====
app.use((req, res) => {
  res.status(404).json({
    error: { codigo: 404, mensagem: 'Rota não encontrada.' }
  });
});

// ===== Tratamento centralizado de erros (500) =====
app.use((erro, req, res, next) => {
  console.error(erro.stack);
  res.status(500).json({
    error: { codigo: 500, mensagem: 'Erro interno do servidor.' }
  });
});

export default app;