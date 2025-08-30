require('dotenv').config();
const express = require('express');
const path = require('path');

const alunosRoutes = require('./routes/alunos');
const professoresRoutes = require('./routes/professores');

const app = express();

// Leitura de JSON e de formulários x-www-form-urlencoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir a página de testes
app.use(express.static(path.join(__dirname, 'public')));

// Rotas
app.use('/alunos', alunosRoutes);
app.use('/professores', professoresRoutes);

// Rota raiz -> página HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Middleware de erro padrão
app.use((err, req, res, next) => {
  console.error('[ERRO]', err);
  res.status(500).json({ error: 'Erro interno do servidor' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
