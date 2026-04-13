function calcular() {
    const preco = parseFloat(document.getElementById('preco').value);
    const taxaporcentagem = parseFloat(document.getElementById('taxa').value);
    const desconto = parseFloat(document.getElementById('desconto').value) || 0;

    const precoComDesconto = preco - desconto;
    const valorTaxa = precoComDesconto * (taxaporcentagem / 100);
    const lucroFinal = precoComDesconto - valorTaxa;

  
    const lucroArredondado = Math.ceil(lucroFinal);

    document.getElementById('out-taxa').innerText = "R$ " + valorTaxa.toFixed(2);

    const elementoLucro = document.getElementById('out-lucro');
    elementoLucro.innerText = "R$ " + lucroArredondado;

    if (lucroArredondado < 50) {
        elementoLucro.style.color = "red";
    } else {
        elementoLucro.style.color = "green";
    }

    document.getElementById('resultado').classList.remove('hidden');
}