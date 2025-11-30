let nums = [];
for (let i = 0; i < 5; i++) {
  nums.push(parseInt(prompt("Número:")));
}
nums.sort((a, b) => b - a);
console.log(nums);
