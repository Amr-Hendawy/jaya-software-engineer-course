// JavaScript Debugging Challenge #092
// Fix the problem in this code. Do not change the Expected Result.

let numbers = [0, 1, 2, 3, 4];
let result = numbers.filter(number => {
  return (number % 2 == 0);
});
console.log(result);

// Expected Result:
// [ 0, 2, 4 ]
