let altura = Number(prompt("Digite a sua altura:"));

if (isNaN(altura)) {
    alert("você não digitou um número");
} else {

    if (altura >= 140){
        alert ("Pode entrar no brinquedo");
    } else {
        alert ("Altura insuficiente.");
    }
}