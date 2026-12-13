// JavaScript Debugging Challenge #044
// Fix the problem in this code. Do not change the Expected Result.

let isLoggedIn = true;
// let message = isLoggedIn ? "Please Login" : "Welcome Back";
let message = !isLoggedIn ? "Please Login" : "Welcome Back";
console.log(message);

// Expected Result:
// Welcome Back
