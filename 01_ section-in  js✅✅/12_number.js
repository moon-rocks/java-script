// const score = 400;
// console.log(score)
// const balance = new Number(100);
// console.log(balance);

// console.log(balance.toString());// this will convert the number to a string and print "100"

// console.log(typeof (balance.toString()));// this will print the type of the value returned by toString() method which is "string"
// console.log(typeof balance);// this will print the type of the balance variable which is "object" because it is created using the Number constructor, it is not recommended to use Number constructor because it creates an object instead of a primitive number, it can cause performance issues and it can lead to unexpected behavior when comparing numbers

// console.log(balance.toFixed(2));// this will convert the number to a string with 2 decimal places and print "100.00"




// let num = 35454678;
// console.log(num.toPrecision(4)); // this will convert the number to a string with 4 significant digits and print "3.545e+7"



// /*********maths ********** */
// console.log(Math.PI);// this will print the value of PI which is 3.141592653589793
// console.log(Math.E);// this will print the value of Euler's number which is 2.718281828459045

// console.log(Math.round(2.5)); // this will round the number to the nearest integer and print 3
// console.log(Math.round(2.4)); // this will round the number to the nearest integer and print 2  
// console.log(Math.floor(2.9)); // this will round the number down to the nearest integer and print 2
// console.log(Math.ceil(2.1)); // this will round the number up to the nearest integer and print 3
// console.log(Math.min(2, 3, 1, 4)); // this will return the minimum value from the given numbers and print 1
// console.log(Math.max(2, 3, 1, 4)); // this will return the maximum value from the given numbers and print 4
// console.log(Math.random()); // this will return a random number between 0 and 1, it can be used to generate random numbers in a specific range by multiplying it with the desired range and adding the minimum value of the range, for example to generate a random number between 1 and 10 you can use Math.floor(Math.random() * 10) + 1
// console.log(Math.pow(2, 3)); // this will return the value of 2 raised to the power of 3 and print 8
// console.log(Math.sqrt(16)); // this will return the square root of 16 and print 4   
// console.log(Math.abs(-5)); // this will return the absolute value of -5 and print 5
// console.log(Math.sign(-5)); // this will return the sign of the number, it will return -1 for negative numbers, 1 for positive numbers and 0 for zero, in this case it will print -1
console.log(Math.trunc(2.9)); // this will return the integer part of the number and print 2
