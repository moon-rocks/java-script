// singleton 

//object literal
// const mystm = symbol("mystm");
const jsuser = {
    name: "chandresh",
    "full name": "chandresh kumar",
    age: 18,
    // [mystm]: "mystm",// this is how we can use a symbol as a property key
    location: "madhubani",
    email: "chandresh@example.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Tuesday", "Wednesday"],
}

// console.log(jsuser.email);// this is how we access the properties of an object
// console.log(jsuser["email"]);// this is another way to access the properties of an object
// console.log(jsuser["full name"]);// this not possible with dot notation because of the space in the property name

// // we can also add new properties to the object


// jsuser.email = "hitesh@chatgpt.com";
// console.log(jsuser);
// Object.freeze(jsuser);// this will prevent any changes to the object
// jsuser.email = "hitesh@gpogpt.com";// this will not change the email property because the object is frozen
jsuser.greeting = function () {
    console.log("hello jsuser");
}
console.log(jsuser.greeting());

jsuser.greetingtwo = function () {
    console.log(`hello js user ${this.name}`); // this keyword refers to the current object, in this case jsuser
}

console.log(jsuser.greetingtwo());