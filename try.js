console.log("JS loaded")
let cars = ["volvo", "toyota", "Benz"];
console.log(cars); 

// homework
let marks = 90;
let grade;

if (marks >= 80) {
    grade = "A";
} 
else if (marks >= 70) {
    grade = "B";
} 
else if (marks >= 60) {
    grade = "C";
} 
else if (marks >= 50) {
    grade = "D";
}
 else if (marks >= 40) {
    grade = "E";
}
 else if (marks >= 30) {
    grade = "O";
} 
else {
    grade = "F";
}

console.log("Grade: " + grade);  
// let marks = 90
// console.log ("Grade: " + grade);

// an array callled scores containing objects with each having a name and score properties
let scores =[
    {name: "Anna", score: 85},    
    {name: "Betty", score: 65},
    {name: "Prossy", score: 45},
    {name: "Rigen", score: 55},
    {name: "floss", score: 75}

    
]
 
scores.forEach(student => {
    let grade;

    if(student.score >= 90){
        grade = "A"
    } else if (student.score >= 80){
        grade = "B"
    } else if (student.score >= 70){
        grade = "C"
   } else if (student.score >= 60){
    grade = "D"
   } else if (student.score >= 50){
    grade = "E"
   } else if (student.score >= 40){
    grade = "F"
   }

   console.log(student.name + "  " +   student.score + " " , grade)



})

// functions
// functions are reuseable blocks of code that perform a specific task, they can take parametrs and return values
//  function declaration
function functionName() {
    // code to be executed
    
}
function functionName(parameter){
    // code to be executed
    // return parameter; returning parameter
}

function funcWidthParameters(parameter1, parameter2, parameter3){
    // code to be executed
    return parameter1 + parameter2 + parameter3; 
    // returning the sum of parameters

}
// working example
function returnSomeValue(){
    let value = "This is my first function in js"
    console.log(value);
}
returnSomeValue();
function returnParameter(parameter){
    return parameter;
}
returnParameter("Hello baby boss")
const result = returnParameter("Hello, baby boss")
console.log(result)
 
function addNumbers(x,y) {
    return x + y;
}
const sum = addNumbers(4,5)
console.log(sum)
