let pos = 0, neg = 0;

for (let i = 0; i < 10; i++) {
  let n = parseInt(prompt("Número:"));
  if (n > 0) pos++;
  else if (n < 0) neg++;
}

console.log("Positivos:", pos);
console.log("Negativos:", neg);
