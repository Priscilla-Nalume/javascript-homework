console.log("JS loaded")
console.log("My name is Priscilla")
//variables
// declaring variables uses the var, let or const keywords
// var is function-scoped
// Var name = "Priscilla"
//Conditionals in java script
//if statement
//definition of if statement
let condition = true
let condition1 = false
let condition2 = true
if (condition) { 
    //code to be executed if condition is true
}
else 
    // code to be executed if condition is false


if (condition1) {
    //code to be executed if condition is true
}
else if (condition2)
    // code to be executed if condition 1 is true

// practice exampleslet 
let (mark = true)
let (mark = 75)

if(mark >69) {
    console.log("Very good, you have passed the exam")

} 
// comparidon operators
// 1. Equal to (==)
// 2. Not equal to (!=)
// 3. strict equal to (===)
x = 5;
y = "5";
// 4. strict not equal to (!==)
// 5. greater than (>)
// 6. less than (<)
// 7. greater than or equal to (>=)
// 8. less than or equal to (<=)

// arrays

// ["toyota", "Benz", "Volvo"]
// ["girl", 23, "uganda"]

let cars = ["volvo", "toyota", "Benz"];
console.log(cars);

// arrow functions
// arrow functions are a more concise way to write functions in js
// they often are used for short, simple functions
const traditionalFunction = function() {
    console.log("this is a traditional function");

}
traditionalFunction();

function anotherTraditionalFunction(){
    console.log("this is another Traditional function")
}
anotherTraditionalFunction();

// arrow function expression
const arrowfunc = () => {
    console.log("this is an arrow function")
}
arrowfunc();

const add = (a,b) => {
    console.log(a+b);

}
add(3,4) 

// JSON(JS OBJECT NOTATION)

// JS object
const task = {
    id: 1,
    title: "complete js assignment",
    completed: false
}
console.log(task); 

// JSON string
const taskJSON = JSON.stringify(task);
console.log(taskJSON);