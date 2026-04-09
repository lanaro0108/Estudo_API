// Importar Framework
const express = require('express');

// Criar a aplicação Express
const app = express();

// Definir a porta
const port = 3000;

// Rota
app.get('/hello', (req, res) => {
    res.json({ message: 'Ola, Mundo!' });
});

app.use((req, res) => {
    res.status(404).json({ message: 'Rota não encontrada' });
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});