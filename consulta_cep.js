const prompt = require('prompt-sync')();

// Menu Principal
function consultaCEP() {
    /*
    1. Solicita o CEP
    2. Monta URL
    3. Faz a requisição HTTP (get)
    4. Retorna a resposta
    */

    let cep = prompt('Digite o CEP (somente números): ');
    cep = cep.trim();

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    fetch(url)
        .then(resposta => {
            return resposta.json();
        })
        .then(dados => {
            if (dados.erro) {
                console.log('CEP não encontrado.');
                return;
            }
            console.log('Dados do CEP: ', dados);
            console.log("CEP: ", dados.cep);
            console.log("Logradouro: ", dados.logradouro);
            console.log("Complemento: ", dados.complemento);
            console.log("Bairro: ", dados.bairro);
            console.log("Localidade: ", dados.localidade);
            console.log("UF: ", dados.uf);
        })
        .catch(erro => {
            console.error('Erro ao consultar CEP:');
            console.log(erro.message);
        });
}

consultaCEP();