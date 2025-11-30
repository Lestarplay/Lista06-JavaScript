let count = 0;

for (let i = 0; i < 10; i++) {
  let n = parseInt(prompt("Número:"));
  if (n >= 10 && n <= 50) count++;
}

console.log("Números entre 10 e 50:", count);
