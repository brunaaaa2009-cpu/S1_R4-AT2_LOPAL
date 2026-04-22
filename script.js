let primeiraSenha = Number(prompt("Cadastre sua senha (apenas números):"));
let segundaSenha = Number(prompt("Digite novamente a senha para confirmação:"));

if (isNaN(primeiraSenha)) {
    alert("Você não digitou um número")
} else {
    
    if (primeiraSenha == segundaSenha){
        alert ("Acesso permitido");
    } else {
        alert ("Senha incorreta");
    }
}