const fs = require('node:fs'); // Permite trabalhar com arquivos do computador
const path = require("node:path");

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json'); // Indica onde está o arquivo que guarda os dados das máquinas

function carregarDados() { // Cria uma função responsável por carregar as informações
    try { 
        if(!fs.existsSync(CAMINHO_ARQUIVO)) { // Verifica se o arquivo existe
        console.warn("aviso: 'maquinas.json' não encontrado. Iniciando lista vazia.");
        return [];
    } 
    const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');

    if(!texto.trim()) {
        return [];
    }
    return JSON.parse(texto);
} catch (erro) {
    console.error("Erro critico ao carregar dados:", error.message);
    return [];
    }
}

const dados = carregarDados();
console.log("Maquinas carregadas com sucesso:", dados.length); // Mostra quantas máquinas foram carregadas

module.exports = {
    carregarDados
}