let temZero = false;

for (let i = 0; i < 5; i++) {
  if (parseInt(prompt("Número:")) === 0) {
    temZero = true;
  }
}

console.log(temZero ? "Existe zero" : "Não existe zero");
