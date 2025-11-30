let pares = [];

for (let i = 0; i < 7; i++) {
  let n = parseInt(prompt("Número:"));
  if (n % 2 === 0) pares.push(n);
}

console.log("Pares:", pares);
