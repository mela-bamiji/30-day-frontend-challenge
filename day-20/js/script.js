// print a first greeting to confirm the script connected.
console.log("Hello, JavaScript!");

// store personal details using const for fixed values and let for values that change
const my_name = "Mela";
let age = 33;
const isStudent = true;

// check the data type of each variable (string, number, boolean)
console.log(typeof my_name);
console.log(typeof age);
console.log(typeof isStudent);

// join text and variables using a template literal with backticks
const intro = `My name is ${my_name}, I am ${age} years old, and student status is ${isStudent}.`;
console.log(intro);

// perform basic math using +, -, *. /, and % (remainder)
const currentYear = 2026;
const birthYear = currentYear - age;
const nextYearAge = age + 1;
const ageDoubled = age * 2;
const halfAge = age / 2;
const remainderByThree = age % 3;

// print results 
console.log(`Estimated birth year: ${birthYear}`);
console.log(`Age next year: ${nextYearAge}`);
console.log(`Double age: ${ageDoubled}, Half age: ${halfAge}, Remainder when divided by 3: ${remainderByThree}`);