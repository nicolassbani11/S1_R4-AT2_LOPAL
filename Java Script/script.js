let altura = Number(prompt("Qual é a sua altura"));

if (isNaN(altura)) {
    alert("você não é um número");
} else if (altura >= 1.40) {
    alert("pode entrar no brinquedo");
} else {
    alert("você não pode entrar no brinquedo");
}