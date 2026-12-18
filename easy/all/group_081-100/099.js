// JavaScript Debugging Challenge #099
// Fix the problem in this code. Do not change the Expected Result.

let users = [
  { name: "Ali", age: 20 },
  { name: "Sara", age: 25 },
];
let result = users.map((user) => {
  return { ...user, age: user.age + 5 };
});
console.log("Updated Array", result);
console.log("Original Array", users);

// Expected Result:
// result ages 25 and 30; original ages 20 and 25
