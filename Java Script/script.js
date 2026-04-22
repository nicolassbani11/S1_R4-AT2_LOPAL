let usuarioSen = prompt("Digite a senha para acessar o sistema");
let confirmSen = prompt("Confirme a senha digitada");

if (usuarioSen == confirmSen) {
    alert("Senha correta, acesso permitido");
} else {
    alert("Senha incorreta, acesso negado");
}