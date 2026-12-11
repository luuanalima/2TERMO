const { carregarDados } = require("./aula01");

function gerarRelatorioStatus(maquinas) {
    console.log("=== RELATORIO DO SUPERVISOR ===");  // mostra o título do relatório

    console.log(`Total de maquinas cadastradas: ${maquinas.length}`);

    //Aplicação de Filtro por status
    const emManutencao = maquinas.filter((m) => m.status === "manutencao");
    console.log(`Maquinas em manutencao (${emManutencao.length}):`);
    emManutencao.forEach((m) => console.log (` - ID ${m.id}: ${m.nome}`)); // Mostra o ID e o nome de cada máquina encontrada

    // Por setor
    const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem'); // Separa somente as máquinas do setor usinagem
    console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`);
}

//Teste
const lista = carregarDados();
gerarRelatorioStatus(lista);