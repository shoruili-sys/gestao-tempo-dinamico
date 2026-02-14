const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Servir arquivos estáticos da pasta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Rota para contar visitas
let visitCount = 0;
app.get('/visits', (req, res) => {
  visitCount++;
  res.json({ count: visitCount });
});

// Rota para feedback
app.post('/feedback', express.json(), (req, res) => {
  console.log('Feedback recebido:', req.body);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});