// JavaScript Debugging Challenge #002
// Fix the problem in this code. Do not change the Expected Result.

let a = 10, b = "20", c = 30;
// let result = a + b + c;
let result = a + +b + c;   // add (+) before b
console.log(result);

// Expected Result:
// 60
