let expressaoAtual = "";

function digitar(valor) {
    expressaoAtual += valor;
    document.getElementById('expressao').innerText = expressaoAtual;
}

function limpar() {
    expressaoAtual = "";
    document.getElementById('expressao').innerText = "0";
    document.getElementById('resultado').innerText = "0";
}

async function calcular() {
    const displayResultado = document.getElementById('resultado');
    
    const resposta = await fetch('http://localhost:5000/calcular', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ expressao: expressaoAtual })
    });

    const dados = await resposta.json();
    displayResultado.innerText = dados.resultado;
}