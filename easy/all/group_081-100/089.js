// JavaScript Debugging Challenge #089
// Fix the problem in this code. Do not change the Expected Result.

let user = { name: "Ahmed", age: 25 };
let copy = {...user};
copy.age = 30;
console.log(user.age);
console.log(copy.age);

// Expected Result:
// 25\n30
