const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');

//Trecho base para cada carregamento do array json, abaixo: ↓

function carregarDados() {
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if(!texto.trim()) return [];
    return JSON.parse(texto);
}
function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

//Ativar a trava de segurança do ID
function atualizarMaquina(id, dadosAtualizados) { // Cria uma função para atualizar os dados de uma máquina
    const maquinas = carregarDados();
    const indice = maquinas.findIndex((m) => m.id === id);

    if (indice === -1) {
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada.`); // Mostra um aviso
        return false;
    }

    //Trava:
    if('id' in dadosAtualizados && dadosAtualizados.id !== id) {
        console.warn("[SEGURANCA] Tentativa de alterar ID bloqueada. O ID original foi  mantido.");
        delete dadosAtualizados.id; // Remove o novo ID para manter o original
    }
    //Mesclar dados atualizados com antigos
    maquinas[indice] = {
        ...maquinas[indice],
        ...dadosAtualizados
    };
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina ID ${id} atualizada com sucesso`),
    maquinas[indice];
    return true;
}
console.log("Teste de atualizacao seguro")
atualizarMaquina(3, {
    setor : "Estampa Pesada",
    status: "manutencao",
    id: 888
});