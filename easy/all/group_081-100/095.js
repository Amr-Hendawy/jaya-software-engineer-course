// JavaScript Debugging Challenge #095
// Fix the problem in this code. Do not change the Expected Result.

let students = [
  { name: "Ali", grade: 90 },
  { name: "Sara", grade: 80 },
  { name: "Mona", grade: 95 }
];
// let names = students.map(student => student.title);
let names = students.map(student => student.name);
console.log(names);

// Expected Result:
// [ 'Ali', 'Sara', 'Mona' ]
