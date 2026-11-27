/*
Keyword - Reserved words that JavaScript uses to do specific things
var
let
const
for
while
if
else
function
*/

//Variables - Something that holds a value
var someVariable = 5
let anotherVariable = 10
const moreVariable = 20

console.log(someVariable + anotherVariable + moreVariable)
// let 1moreVariable = 30 - You cannot name a variable with number
// let moreVariable = 30

//RULES FOR VARIABLE
/*
1. Can be alphanumeric
2. Can contain certain lower uppercase letters
3. Can contain certain symbols, such as _ or $
4.Cannot start with a number
5. Can start with a symbol
*/

//Variable and their Case Type
// let some_variable - SnakeCase
// let someVariable - camelCase
// let SomeVariable - PascalCase
// let SOME_VARIABLE - UPPER_SNAKE_CASE or SCREAMING_SNAKE_CASE
// let some-variable - kebab-case

//Data Types - Type of data that is stored
// PRIMITIVE DATA TYPE
// String - alphanumeric / words / something within the quotes
// Used to represent letter or number in a literaral sense

// Boolean - true or false

// Intergers (in javascript, it's known as numbers)
//Does numbers include decimal numbers? - Yes

//NON-PRIMITIVE DATA TYPES
// Array - A collection of variables that will be arranges in number sequence, index start at 0

//Object - A collection of variables that is represented by 
//         key - value pairs

//Operators
// = (Assignment Operator)

// COMPARISON OPERATORS
// == (Equality Operator) - Basicly check if left side = right side
// > (Greater Than Operator)
// < (Less Than Operator)
// >= (Greater Than or Equal Operator)
// <= (Less Than or Equal Operator)
// ! (Inequality Operator) - Returns true if left side is not equa; to right side

// STRICT EQUALITY & INEQUALITY
// === (Same as the euqality operator, but will check data types as well)999
// !== (The opposite of strict equality operator)

const stringNumber = "10"
const anotherStringNumber = "20"
const newNumber = stringNumber + anotherStringNumber

console.log(newNumber)

//Write me a for loop that console log from 1 - 5

for(let i = 1; i <= 5; i++){
    console.log(i)
}

//Using the same loop, can you use 6 instead of 5, but still achieve
// the same result?

for(let i = 1; i < 6; i++){
    console.log(i)
}

//WHILE LOOP
//Write me a while loop that makes you do push-ups fpr 20 times

let i = 1;
while(i <=20){
    console.log(i);
    i++;
}

//Loops with arrays
let fruit = ["Apple", "Banana", "Orange"]
for(let fruit of fruits){
    console.log(fruit)
}
// This is an example of an array for ... of loop

//Loops with Objects
const user = {name: "Alex", role: "admin"}
Object.vakues(property).forEach((prop) => {
    console.log(prop)
})
//More similar version to for ... of
for(const [key, value] of Object.entries(user)){
    console.log(`${key}: ${value}`)
}

// Array of Objets interaction with loops
const istOfUser = [
    {
        name: "Alex",
        age: "27",
        role: "senior Software Developer",
        experience: 60
    },
    {
        name: "James",
        age: "24",
        role: "Network Engineer",
        experience: 24
    },
    {
        name: "Alicia",
        age: "22",
        role: "Software Developer",
        experience: 24
    },
]

//Output the user's name, age, role and experience
for(const user in listOfUser){
    console.log(`This user's name is ${user,name}`)
    console.log(`This user's age is ${user,age} years old`)
    console.log(`This user's role is ${user,role}`)
    console.log(`This user's experience is ${user,experience} month of experience`)
}

// Modify the code above, feel free to add anything, but I want the 
// amount of experiemce displayed to be listed as years and month.

// Array of Objets interaction with loops
const listOfUser = [
    {
        name: "Alex",
        age: "27",
        role: "senior Software Developer",
        years: "3",
        month: "9",
    },
    {
        name: "James",
        age: "24",
        role: "Network Engineer",
        years: "12",
        month: "1",
    },
    {
        name: "Alicia",
        age: "22",
        role: "Software Developer",
        years: "5",
        month: "9",
    },
]

//Output the user's name, age, role and experience
for(const user in listOfUser){
    console.log(`This user's name is ${user,name}`)
    console.log(`This user's age is ${user,age} years old`)
    console.log(`This user's role is ${user,role}`)
    console.log(`This user's experience is ${user,years} and ${user,month} of experience`)
}