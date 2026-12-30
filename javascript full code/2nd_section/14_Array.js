// Array 

// const myArray = [1, 2, 3, 4, 5];
// console.log(myArray);// this will print the array [1, 2, 3, 4, 5]
// console.log(myArray.length);// this will print the length of the array which is 5
// let myArray2 = [1, "chandresh", true, null];
// console.log(myArray2);// this will print the array [1, "chandresh", true, null] which contains different types of values

// let new_array = myArray.join();
// console.log(myArray)
// console.log(typeof myArray);// this will print the type of myArray which is object because arrays are objects in JavaScript
// console.log(new_array);
// console.log(typeof new_array);// this will print the type of new_array which is string because join() method converts the array into a string

let myArray = [1, 2, 3, 4, 5];
const myn1 = myArray.slice(1, 3);// this will return a new array containing the elements from index 1 to index 2 (3 is not included) and print [2, 3]
console.log(myn1);
console.log("A", myArray);// this will print the original array [1, 2, 3, 4, 5] because slice() method does not modify the original array
const myn3 = myArray.splice(1, 3);// this will return a new array containing the elements from index 1 to index 3 (4 is not included) and print [2, 3, 4] and modify the original array to [1, 5]
console.log(myn3);
console.log("B", myArray);// this will print the modified array [1, 5] because splice() method modifies the original array