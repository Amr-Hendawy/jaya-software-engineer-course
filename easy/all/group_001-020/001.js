// JavaScript Debugging Challenge #001
// Fix the problem in this code. Do not change the Expected Result.

let price = "100";
let quantity = 3;
// let total = price * quantity;
let total = Number(price) * quantity;   // ADD number 
console.log(total);
console.log(typeof total);

// Expected Result:
// 300\nnumber
