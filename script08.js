let somaP = 0, somaI = 0, contP = 0, contI = 0;

for (let i = 0; i < 5; i++) {
  let n = parseInt(prompt("Número:"));
  
  if (n % 2 === 0) {
    somaP += n;
    contP++;
  } else {
    somaI += n;
    contI++;
  }
}

console.log("Média pares:", contP > 0 ? somaP / contP : 0);
console.log("Média ímpares:", contI > 0 ? somaI / contI : 0);
