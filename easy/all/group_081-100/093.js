// JavaScript Debugging Challenge #093
// Fix the problem in this code. Do not change the Expected Result.

let ages = [12, 18, 25, 15, 30];
// let adults = ages.map(age => age >= 18);
let adults = ages.filter(age => age >= 18);
console.log(adults);

// Expected Result:
// [ 18, 25, 30 ]
