// DEFINIÇÃO DAS VARIÁVEIS:
let qtdPista = 100;
let qtdSuperior = 200;
let qtdInferior = 400;

// FUNÇÃO PARA COMPRA DO INGRESSO:
function comprarIngresso() {
    let tipoIngresso = document.getElementById("tipo-ingresso");
    let qtdCompra = parseInt(document.getElementById("qtd").value);

    // PARA EVITAR BUGS:
    if (isNaN(qtdCompra) || qtdCompra <= 0) {
        alert("Por favor, selecione um valor maior que 0 para comprar.");
        return;
    }

    // COMPRA DO INGRESSO INFERIOR:
    if (tipoIngresso.value == "inferior") {
        if (qtdCompra > qtdInferior) {
            alert("Não há mais ingressos cadeira inferior disponíveis.");
        } else {
            qtdInferior -= qtdCompra;
            quantidadeDisponivel("qtd-inferior", qtdInferior);
            alert("Compra realizada com sucesso!");
        }
    }

    // COMPRA DO INGRESSO SUPERIOR:
    else if (tipoIngresso.value == "superior") {
        if (qtdCompra > qtdSuperior) {
            alert("Não há mais ingressos cadeira superior disponíveis.");
        } else {
            qtdSuperior -= qtdCompra;
            quantidadeDisponivel("qtd-superior", qtdSuperior);
            alert("Compra realizada com sucesso!");
        }
    }

    // COMPRA DO INGRESSO PISTA:
    else if (tipoIngresso.value == "pista") {
        if (qtdCompra > qtdPista) {
            alert("Não há mais ingressos pista disponíveis.");
        } else {
            qtdPista -= qtdCompra;
            quantidadeDisponivel("qtd-pista", qtdPista);
            alert("Compra realizada com sucesso!");
        }
    }
}

// FUNÇÃO QUE MANIPULA AS QUANTIDADES DISPONÍVEIS:
function quantidadeDisponivel(id, qtd) {
    document.getElementById(id).textContent = qtd;
}