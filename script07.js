let positivos = 0;

for (let i = 0; i < 10; i++) {
  if (parseInt(prompt("Número:")) > 0) {
    positivos++;
  }
}

console.log("Positivos:", positivos);
