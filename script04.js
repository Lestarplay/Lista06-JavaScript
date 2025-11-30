let qtdePares = 0;

for (let i = 0; i < 5; i++) {
  if (parseInt(prompt("Digite um número:")) % 2 === 0) {
    qtdePares++;
  }
}

console.log("Quantidade de pares:", qtdePares);
