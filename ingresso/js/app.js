function comprar() {
    let tipo = document.getElementById('tipo-ingresso').value;
    let quantidade = parseInt(document.getElementById('qtd').value);

    if(tipo == 'pista') {
        comprarLugar('qtd-pista', quantidade, 'pista');
    } else {
        if(tipo == 'superior') {
            comprarLugar('qtd-superior' ,quantidade, 'cadeira superior');
        } else {
            comprarLugar('qtd-inferior', quantidade, 'cadeira inferior');
        }
    }
}

function comprarLugar(idSpan, quantidade, lugar) {
    let spanPista = document.getElementById(idSpan);
    let quantidadeAtual = parseInt(spanPista.textContent);
    
    let novaQuantidade = quantidadeAtual - quantidade;

    if(novaQuantidade < 0) {
        alert(`Quantidade indisponível de ingressos na ${lugar}.`);
        return;
    }
    spanPista.innerHTML = novaQuantidade;

    let xQuantidade = document.getElementById('qtd');
    xQuantidade.value = '';
}