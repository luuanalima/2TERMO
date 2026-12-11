const busca = require('./aula1') // Importa as informações do arquivo da aula 1

function buscarPorId(maquinas, id) {
    const encontrada = maquinas.find((m) => m.id === id);
    return encontrada ?? null;
}

const lista = carregarDados(); // Carrega a liosta de máquinas

const busca1 = buscarPorId(lista, 2);
console.log("Busca por ID 2:", busca1 ? busca1.nome : "Maquina nao encontrada.");

const busca2 = buscarPorId(lista, 99); // Procura uma máquina com ID 99
console.log("Busca ID 99:", busca2 ? busca2.nome: "Maquina nao encontrada.");