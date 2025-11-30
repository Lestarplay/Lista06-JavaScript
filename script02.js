let soma = 0;
for (let i = 0; i < 10; i++) {
  soma += parseInt(prompt(`Digite o ${i+1}º número:`));
}
console.log("Soma =", soma);
