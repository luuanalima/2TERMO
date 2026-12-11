const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');

//Trecho base para cada carregamento do array json, abaixo: ↓

function carregarDados() {
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if(!texto.trim()) return [];
    return JSON.parse(texto); // Transforma  o texto em dados do JavaScript
}
function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8'); // Salva a lista atualizada no arquivo JSON
}
//trecho de atualização (update) ↓
function atualizarStatus (id, novoStatus) {
    const maquinas = carregarDados();

    const maquina = maquinas.find((m) => m.id === id);

    if (!maquina) {
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada`);
        return false;
    }
    const statusAnterior = maquina.status;
    maquina.status = novoStatus; // faz a alteração em memória

    salvarMaquinas(maquinas); // Grava no disco
    console.log(`[SUCESSO] Maquina ID ${id} alterada: '${statusAnterior}' -> '${novoStatus}' `);
    return true;
}

//teste
console.log("=== Teste exercicio 6: Atualizar Status ===");
atualizarStatus(2, "Operacional"); // Atualiza máquina ID 2
atualizarStatus(999, "Operacional"); // Testa um ID não existente