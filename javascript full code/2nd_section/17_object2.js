// const tinderUser = new Object(); 
// const tinderUser = {};// object literal syntax
// tinderUser.id = '123abc';
// tinderUser.name = 'John Doe';
// tinderUser.isLoggedIn = false;

// console.log(tinderUser);


//****** Nested Objects ******

// const regularUser = {
//     email: 'john@example.com',
//     fullName: {
//         userFullName: { firstName: 'chandresh', lastName: 'kumar' }
//     }
// };

// console.log(regularUser.fullName.userFullName.firstName + ' ' + regularUser.fullName.userFullName.lastName);// this will print 'chandresh kumar' in the console. We can access nested objects using dot notation.

const obj1 = { 1: "a", 2: "b" };
const obj2 = { 3: "c", 4: "d" };
const obj3 = { ...obj1, ...obj2 };// this is called spread operator. It is used to copy the properties of one object to another object. It is also used to merge two or more objects into one object.
console.log(obj3);// this will print {1: "a", 2: "b", 3: "c", 4: "d"} in the console. We can also use spread operator to copy the properties of one object to another object.\

console.log(tinderUser.hasOwnProperty('name'));// this will print true in the console. We can use hasOwnProperty() method to check if a property exists in an object or not. It returns true if the property exists in the object, otherwise it returns false.