let valorCompra = Number(prompt("Qual foi o valor da sua compra?"));
let valorFinal = valorCompra*0.02
let valorDesconto = valorCompra - valorFinal

if (isNaN(valorCompra)) {
    alert ("Você não digitou um número");
} else {

    if(valorCompra >= 150){
        alert (`O valor com desconto de 2% é ${valorDesconto}`);
    } else {
        alert (`o valor da compra é ${valorCompra}`);
    }
}