"use strict"; // treat all js code as newer version

// alert(3 + 4); // 7

// alert("3" + "4"); // "34" // we are using nodejs, not browser, so we will use console.log instead of alert

console.log(3 + 4);// 7
// data types in js:
//01. primitive data types
// number => 2 to pow 53
// bigint => 2 to pow 1024
// string => "hello"
// boolean => true/false
// null => stands for "nothing", "empty" or "value unknown"
// undefined => undefined
// symbol => symbol("id")
//02. non-primitive data types
// object => {name: "john", age: 30}
// array => [1, 2, 3, 4, 5]
// function => function greet() { console.log("hello"); }
console.log(typeof 3); // "number"
console.log(typeof "hello"); // "string"
console.log(typeof true);       // "boolean"
console.log(typeof null);    // "object" (this is a known bug in JavaScript, null is actually a primitive type)         
console.log(typeof undefined); // "undefined"
console.log(typeof Symbol("id"));   // "symbol"                 
console.log(typeof { name: "john", age: 30 }); // "object"
console.log(typeof [1, 2, 3, 4, 5]); // "object" (arrays are also objects in JavaScript)
console.log(typeof function greet() { console.log("hello"); }); // "function" (functions are a special type of object in JavaScript)

