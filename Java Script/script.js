let precoCompra = Number(prompt("coloque o valor da conta"));

if (isNaN(precoCompra)) {
  alert ("você não é um numero");  
} else if (precoCompra >= 150) {
    let desconto = precoCompra - (precoCompra * 0.02);
    alert("o valor do desconto é de " + desconto);
} else {
    alert("o valor será de " + precoCompra);
}


  
  