// Arrays Methods 

// forEach, map, filter, some, every, reduce

// let arr = [1,2,3,4,5];

// arr.forEach((el)=>{
//     console.log(el);
// })

// let arr1 = [
//     {
//         name: "aman",
//         marks: 55
//     },
//     {
//         name: "ankit",
//         marks: 97
//     },
//     {
//         name:"vikash",
//         marks: 95
//     }
// ]

// arr1.forEach((stu)=>{
//     console.log(stu.marks);
// })  

// Map Method: It Map perticular condtion with all elements of the array.
// let newArr = arr.map(some function definition or name)


// let num = [1,2,3];

// let double = num.map((n)=>{
//     return n*2;
// })


//Filter function

// let newArr = arr.filter(()=>{ filter perticular condition })
// filter is generally filter the value on the perticular value which is ture. and reject the value which is not sartified the condition

// let numbers = [1,2,3,4,5,6,7,8,9,10];

// let ans = numbers.filter((num)=>{
//     return num % 2 == 0;
// })
// OR 
// let ans = numbers.filter((num)=> num % 2 == 0)


// Every Method: It return ture if every element of array gives ture for some function.Else return false.
// arr.every(some function definition or name);
//Some method: It return ture if some elements of array give ture for some function. Else return fales.
// arr.some(some function definition or name);


//Reduce: Reduce the array to a single value.

// arr.reduce(reducer funtion with 2 variables for (accumulator, element));

// let arr = [1,2,3,4,5,6,7,8,9];
// let max = 1;
// for(let i = 1; i <= arr.length; i++){
//     if(max < arr[i]){
//         max = arr[i];
//     }
// }

// console.log(max);

// let max = arr.reduce((max, ele)=>{
//     if(max < ele){
//         return ele;
//     }else{
//         return max;
//     }
// });
// console.log(max);


// Practice Questions 
// Check if all numbers in our array are multiples of 10 or not;

// let nums = [10,20,30,40];
// let ans = nums.every((el) => {
//     return el % 10 == 0;
// });
// OR
// let ans = nums.every((el)=> el %10 == 0);

// Create a function to find the min number in an array.

// let min = nums.reduce((min, ele)=>{
//     if(ele > min){
//         return min;
//     }
//     else
//         return ele;
// });

// console.log(min);
