const trueStatement = true
if(trueStatement){
    console.log("This is statement is true")
}else{
    console.log("This is statement is false")
}

//Using Compatison Operators
const marks = 70
const failGrade = 59
if(marks <= failGrade){
    console.log("You failed")
}else{
    console.log("You Passed")
}

//write the else, but the cpde blocks for it and else have to be flipped
if(marks > failGrade){
    console.log("You Passed")
}else{
    console.log("you Failed")
}


//Calculate the amount of OT pay, if you have OT for more than 15 hours, the rate is 2x the standard rate, otherwise you get 1.5x the standard rate
const standardPay = 8
const minimunHours = 40
const otHours = 20
if (otHours > 15) {
    otRate = standardPay * 2;
} else {
    otRate = standardPay * 1.5;
}

const anArray = [10, 20, 30, 40]

const anObject = {
    a: 10,
    b: 20,
    c: "some words",
    d: [50, 60, 70, 80]
}

const anotherArray = [
    anObject,
    {
        id: 101,
        name: "Check"
    },
    {
        oID: 203,
        name: "This"
    },
    [
        304,
        "out"
    ]
]