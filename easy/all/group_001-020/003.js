// JavaScript Debugging Challenge #003
// Fix the problem in this code. Do not change the Expected Result.

let user = null;
// if (typeof user === "null") 
if (typeof user === "object"){ // object instead of null
  console.log("User is empty");
} else {
  console.log("User exists");
}

// Expected Result:
// User is empty
