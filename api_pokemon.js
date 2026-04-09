// Pokemon API - Consulta por nome ou ID

const prompt = require('prompt-sync')();
console.clear();

// Função principal
async function consultaPokemon() {
    while (true) {
        console.log("----- Consulta de Pokémon -----");
        let escolha = prompt('Deseja consultar por nome ou ID? (nome/id): ');
        escolha = escolha.trim().toLowerCase();

        if (escolha === 'id') {
            let id = prompt('Digite o ID do Pokémon: ').trim();
            await buscarPokemon(id);
            break;
        } 
        else if (escolha === 'nome') {
            let nome = prompt('Digite o nome do Pokémon: ').trim().toLowerCase();
            await buscarPokemon(nome);
            break;
        } 
        else {
            console.clear();
            console.log('Opção inválida. Tente novamente.\n');
        }
    }
}

// Função única para buscar Pokémon
async function buscarPokemon(valor) {
    const url = `https://pokeapi.co/api/v2/pokemon/${valor}/`;

    try {
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error("Pokémon não encontrado!");
        }

        const dados = await resposta.json();

        console.log("\n----- Dados do Pokémon -----");
        console.log("Nome:", dados.name);
        console.log("ID:", dados.id);
        console.log("Tipos:", dados.types.map(t => t.type.name).join(", "));
        console.log("Altura:", dados.height);
        console.log("Peso:", dados.weight);

        let continuar = prompt('Deseja consultar outro Pokémon? (s/n): ').trim().toLowerCase();
        if (continuar === 's') {
            await consultaPokemon();
            console.clear();
        } else {
            console.log("Encerrando a consulta. Até mais!");
        }

    } catch (erro) {
        console.log("Erro:", erro.message);
    }
}

consultaPokemon();