let somaPos = 0, somaNeg = 0;

for (let i = 0; i < 10; i++) {
  let n = parseInt(prompt("Número:"));
  if (n > 0) somaPos += n;
  else if (n < 0) somaNeg += n;
}

console.log("Soma positivos:", somaPos);
console.log("Soma negativos:", somaNeg);
