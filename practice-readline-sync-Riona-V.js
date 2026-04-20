const input = require('readline-sync');

let userName = input.question("What is your name? ");
console.log("Hello, " + userName + "!");

let q1Response = input.question("When passed into an if statement, what does a non-empty string evaluate to? ");
console.log("Your answer: " + q1Response);

let q2Response = input.question("What function can we use to convert a number into a string? ");
console.log("Your answer: " + q2Response);

let q3Response = input.question("What operator do we use to compare two values without worrying about implicit conversion? ");
console.log("Your answer: " + q3Response);

let q4Response = input.question("Is a nonzero number truthy or falsy? ");
console.log("Your answer: " + q4Response);

let q5Response = input.questionInt(" \"42\"- 2 = ? ");
console.log("Your answer: " + q5Response);