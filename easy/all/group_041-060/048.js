// JavaScript Debugging Challenge #048
// Fix the problem in this code. Do not change the Expected Result.

let settings = { darkMode: false };
// let darkMode = settings.darkMode || true;
let darkMode = settings.darkMode ?? true;
console.log(darkMode);

// Expected Result:
// false
