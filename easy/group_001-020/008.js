// JavaScript Debugging Challenge #008
// Fix the problem in this code. Do not change the Expected Result.

let result = "Hello" * 5;
// console.log(result)
// console.log(typeof NaN)
console.log(NaN === NaN)

if (Number.isNaN(result)) {
  console.log("Invalid Number");
} else {
  console.log("Valid Number");
}

// Expected Result:
// Invalid Number
