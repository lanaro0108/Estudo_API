// Importa o Express (Framework para APIs)
const express = require('express');
// Importar o FS para leitura e escrita de arquivos
const fs = require('fs');
// Importar o PATH
const path = require('path');

// Cria a aplicação express
const app = express();

// Definir uma porta para o server
const PORT = 3000;

// Permite o servidor entender JSON enviado no Body
app.use(express.json());

// Caminho do arquivo
const ARQUIVO = path.join(__dirname, "contatos.json");

// Ler dados do JSON
function lerDados() {
    const json = fs.readFileSync(ARQUIVO, "utf-8");
    return JSON.parse(json);
}

// Salvar dados no JSON
function salvarDados(dados) {
    fs.writeFileSync(ARQUIVO, JSON.stringify(dados, null, 2));
}

// Rota POST - Adiciona um contato
app.post("/contatos/:grupo", (req, res) => {
    const grupo = req.params.grupo;
    const { nome, telefone } = req.body;

    const dados = lerDados();

    // Verifica se o grupo existe
    if (!dados[grupo]) {
        return res.status(404).json({ erro: "Grupo não encontrado!" });
    }

    // Validação
    if (!nome || !telefone) {
        return res.status(400).json({
            erro: "Nome e telefone são obrigatórios"
        });
    }

    // Adiciona o contato
    dados[grupo].push({ nome, telefone });

    // Salva
    salvarDados(dados);

    res.status(201).json({
        mensagem: "Contato adicionado com sucesso",
        contato: { nome, telefone }
    });
});


// Rota PUT - Atualiza um contato
app.put("/contatos/:grupo/:index", (req, res) => {
    const grupo = req.params.grupo;
    const index = parseInt(req.params.index);
    const { nome, telefone } = req.body;

    const dados = lerDados();

    // Verifica grupo
    if (!dados[grupo]) {
        return res.status(404).json({ erro: "Grupo não encontrado!" });
    }

    // Verifica índice
    if (index < 0 || index >= dados[grupo].length) {
        return res.status(404).json({ erro: "Contato não encontrado" });
    }

    // Atualiza
    dados[grupo][index] = { nome, telefone };

    salvarDados(dados);

    res.json({
        mensagem: "Contato atualizado com sucesso",
        contato: dados[grupo][index]
    });
});


// Rota DELETE - Remove um contato
app.delete("/contatos/:grupo/:index", (req, res) => {
    const grupo = req.params.grupo;
    const index = parseInt(req.params.index);

    const dados = lerDados();

    // Verifica grupo
    if (!dados[grupo]) {
        return res.status(404).json({ erro: "Grupo não encontrado!" });
    }

    // Verifica índice
    if (index < 0 || index >= dados[grupo].length) {
        return res.status(404).json({ erro: "Contato não encontrado" });
    }

    // Remove
    const removido = dados[grupo].splice(index, 1);

    salvarDados(dados);

    res.json({
        mensagem: "Contato excluído com sucesso",
        contato: removido[0]
    });
});

app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});