// JavaScript Debugging Challenge #005
// Fix the problem in this code. Do not change the Expected Result.

let userName;
console.log(userName);
// if (userName === null) 
if (userName == undefined){
  console.log("No Name");
} else {
  console.log(userName);
}

// Expected Result:
// undefined\nNo Name
