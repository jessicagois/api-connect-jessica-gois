import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.status(200).json({
    api: 'API Connect',
    versao: '1.0.0',
    status: 'online',
    mensagem: 'API de gerenciamento de usuarios em funcionamento'
  });
});

app.use((req, res) => {
  res.status(404).json({
    sucesso: false,
    mensagem: 'Rota nao encontrada'
  });
});

app.use((erro, req, res, next) => {
  console.error(erro.stack);
  res.status(500).json({
    sucesso: false,
    mensagem: 'Erro interno do servidor'
  });
});

export default app;