// Function => function is the basic a block of code, to perform the perticular task.


//=> Create a function to roll a dice and alwayes display the value of dice (1 to 6).




// function role() {

//     let number = Math.floor(Math.random() * 6 + 1)

//     console.log(number);
// }


// Create a Function that gives us the averge of 3 number

function cal_Avg(a,b,c){

    let avg = (a + b + c) / 3

    console.log(`Avg ${avg}`);
}


// Create the function that return the sum of number from 1 to n.

function sum(n){

    let sum = 0;
    for(let i=0; i<=n; i++){
        sum = sum + i;
    }
    return sum;
}

let total = sum(5);
console.log(total);


// Create the a function that return the concatenation of all strinngs in an array.

let str = ["hi", "hel1lo", "ankit", "bye"];

function adding(str){
    let sum = "";

    for (let i=0; i < str.length ;i++){
        sum = sum + str[i];
    }
    return sum;
}

adding(str);


// NOTE:
/*
Lexical shop: a variable define outside a function can be accessible inside another function desfined after the variable declaration.

The opposite is NOT ture.


Higer Order function: A function that does one or both:

1) takes one or more multiple function aas agruments,
2) return a function
====================================================================

this keyword
-------------
this keyword refers to an object that is executing the current piece of code.

try & catch => the try and catch statement allow you to defie a block of code to be tested for error while it is being executed.

the catch statement allows you to define a block of code to be executed, if an error occurs in the try block.

Set Timeout => setTimeout(function, timeout)

*/

// console.log("Hello !");

// setTimeout(()=>{
//     console.log("Ankit");
    
// }, 3000)

// console.log("Welcome");

// setInterval
// clearInterval(ID)

// Write the arrow function that return the square of a number "n";

const square = (n) => n*n ;


// write a function that print "Hello world" 5 timesat intervalsof 2 second

let id = setInterval(()=>{
        console.log("Hellow Word");      
    }
,2000)

setInterval(()=>{
    clearInterval(id);
    console.log("Interval clear!...");
    
},10000)

