function sortear() {
    let quantidade = document.getElementById('quantidade').value;
    let de = document.getElementById('de').value;
    let ate = document.getElementById('ate').value;
    let naoRepetir = document.getElementById('nao-repetir').checked;

    if (quantidade == '' || de == '' || ate == '') {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    quantidade = parseInt(quantidade);
    de = parseInt(de);
    ate = parseInt(ate);

    if (de >= ate) {
        alert('Campo "Do número" deve ser inferior ao campo "Até o número". Verifique!');
        return;
    }

    let intervalo = ate - de + 1;
    if (naoRepetir && quantidade > intervalo) {
        alert('Quantidade de números a sortear é maior que o intervalo disponível com a opção "Não repetir" ativada!');
        return;
    }

    let sorteados = [];
    let numero;

    for (let i = 0; i < quantidade; i++) {
        numero = obterNumeroAleatorio(de, ate);

        if (naoRepetir) {
            while (sorteados.includes(numero)) {
                numero = obterNumeroAleatorio(de, ate);
            }
        }
        
        sorteados.push(numero);
    }

    let resultado = document.getElementById('resultado');
    resultado.innerHTML = '<label class="texto__paragrafo">Números sorteados: </label>';
    
    const delay = 500;
    sorteados.forEach((numero, index) => {
        setTimeout(() => {
            let span = document.createElement('span');
            span.className = 'numero-sorteado';
            span.innerText = numero;
            resultado.appendChild(span);
        }, (index + 1) * delay);
    });
    
    alterarStatusBotao();
}

function obterNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterarStatusBotao() {
    let botao = document.getElementById('btn-reiniciar');
    if (botao.classList.contains('container__botao-desabilitado')) {
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
        botao.disabled = false;
    } else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
        botao.disabled = true;
    }
}

function reiniciar() {
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados: nenhum até agora</label>';
    document.getElementById('nao-repetir').checked = false;
    alterarStatusBotao();
}
