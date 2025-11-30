let nums = [];
for (let i = 0; i < 10; i++) {
  nums.push(parseInt(prompt("Número:")));
}
nums.sort((a, b) => a - b);
console.log(nums);
