// primitive data types in js are number, string, boolean, null, undefined, symbol and bigint
// non-primitive(reference) data types in js are object, array and function

const id = Symbol('123');
const logid = Symbol('123');
console.log(id == logid);// this will print the value of id==logid which is false because symbols are unique and cannot be compared with each other 
// typeof operator is used to check the data type of a variable or value
console.log(typeof null); // this will print the value of null and its data type which is "object" (this is a known bug in JavaScript, null is actually a primitive type)
console.log(typeof undefined);  // this will print the value of undefined and its data type which is "undefined"
console.log(typeof Symbol("id"));
// this will print the value of Symbol("id") and its data type which is "symbol"
console.log(typeof { name: "john", age: 30 });// this will print the value of { name: "john", age: 30 } and its data type which is "object"
console.log(typeof [1, 2, 3, 4, 5]);// this will print the value of [1, 2, 3, 4, 5] and its data type which is "object" (arrays are also objects in JavaScript)
console.log(typeof function greet() { console.log("hello"); });// this will print the value of function greet() { console.log("hello"); } and its data type which is "function" (functions are a special type of object in JavaScript)

