let nums = [];
for (let i = 0; i < 5; i++) {
  nums.push(parseInt(prompt("Número:")));
}

console.log("Maior:", Math.max(...nums));
console.log("Menor:", Math.min(...nums));
