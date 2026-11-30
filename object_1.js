// // const post = {
// //     username: "@ankit_kumar",
// //     content: "This is my first post",
// //     likes: 150,
// //     reposts: 5,
// //     tags: ["@ak"]
// // }

// const classInfo = {

//     aman: {
//         grade: "A+",
//         city: "Lucknow"
//     },
//     karan: {
//         grade: "0",
//         city: "Delhi"
//     }
// };

// Math object 
// properties  Math.PI give the value of pi
// Math.E give the value of 

/*
Methods
Math.abs(n)  give the abslute value
Math.pow(a,b) give the power of a on b
Math.floor(n) math.floor round_off the value and give the same value or less then n => nearnest samllest int value.

Math.ceil(n) => it round_off the value to the largest int value


*/

// => Genrate a Random number between 1 and 100.

// let random = Math.floor(Math.random() * 100 )  + 1
// console.log(random)

// User enter a max number & then tries to guess a random generated number between 1 to max.
const max = prompt("Enter the max number");

const random = Math.floor( Math.random() * max ) + 1;

let guess = prompt("Guess the number");

while(true){

    if(guess == "quit"){
        console.log("User Quit");
        break;
    }

    if(guess == random){
        console.log("You are right!");
        break;
    }
    else if (guess < random){
        guess = prompt("Your guess is to small, Please try again with big value");
    }
    else{
      guess = prompt("Your guess is to large, Please try again with small value");  
    }

}

