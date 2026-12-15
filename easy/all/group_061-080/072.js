// JavaScript Debugging Challenge #072
// Fix the problem in this code. Do not change the Expected Result.

// let score = 100;
// function updateScore() {
//   let score = 50;
// }
// updateScore();
// console.log(score);

let score = 100;
function updateScore() {
  let score = 50;
  return score
}

console.log(updateScore());

// Expected Result:
// 50
