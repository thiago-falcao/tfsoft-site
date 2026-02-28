const express = require('express');
const path = require('path');
const app = express();
const porta = 3000;

// Habilita o Express para servir arquivos estáticos na mesma pasta
// Isso é útil caso você queira separar imagens ou CSS no futuro
app.use(express.static(__dirname));

// Rota Principal (Home) - Carrega o index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Rota da página de Projeto (Detalhes) - Carrega o projeto.html
app.get('/projeto.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'projeto.html'));
});

// Inicia o servidor
app.listen(porta, () => {
    console.log(`🚀 Servidor rodando com sucesso!`);
    console.log(`👉 Acesse no navegador: http://localhost:${porta}`);
    console.log(`🛑 Para parar o servidor, aperte Ctrl + C no terminal.`);
});