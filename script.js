let numero = Number (prompt("Digite um número inteiro"));

// isNaN declara falso se for um número
// let declara uma variável

if (isNaN(numero)) {
    alert ("Você não digitou um número"); 
} else {
    if (numero % 2 == 0){
        alert ("O número é par");
    } else {
        alert ("O número é impar");

    }  
}