// stack (primitivve), heap (reference), code (function)

// stack is used to store primitive data types and function calls, it is a last in first out (LIFO) data structure, it is faster than heap because it is stored in contiguous memory locations and it is automatically managed by the JavaScript engine, it has a limited size of 1MB to 2MB depending on the browser and it can cause stack overflow error if we exceed the limit
// heap is used to store reference data types, it is a first in first out (FIFO) data structure, it is slower than stack because it is stored in non-contiguous memory locations and it is manually managed by the programmer, it has a larger size than stack and it can cause memory leak if we do not free the memory after use

// code is used to store the executable code of the program, it is stored in a separate memory area and it is executed by the JavaScript engine, it is faster than stack and heap because it is stored in a separate memory area and it is optimized by the JavaScript engine, it has a limited size of 1MB to 2MB depending on the browser and it can cause code overflow error if we exceed the limit

let userOne = {
    name: "chandresh",
    age: 27,
    email: "ck@example.com"
}
let userTwo = userOne;// this will create a reference to the same object in the heap, so any changes made to userTwo will also affect userOne because they are pointing to the same object in the heap
userTwo.name = "john";// this will change the name property of the object in the heap to "john", so both userOne and userTwo will have the name property as "john"
console.log(userOne.name);// this will print the value of name property of userOne which is "john"
2