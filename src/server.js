import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('=================================');
  console.log(' API Connect');
  console.log(` Servidor rodando em http://localhost:${PORT}`);
  console.log('=================================');
});