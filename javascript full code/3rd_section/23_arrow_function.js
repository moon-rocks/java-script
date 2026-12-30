/****this keyboard*******/

const user = {
    userName: "chandresh kumar",
    price: 999,
    welcomeMessage: function () {
        console.log(this);
    }
}
//user.welcomeMessage();// use call function otherwise function not include

//user.userName = "Aayush kumar";//value change

//user.welcomeMessage();// userName change because name change

///console.log(this);




// function chai() {
//     let name = "chandresh"
//     console.log(this.)
// }
// function chai() {
//     let name = "chandresh"
//     console.log(this.)
// }
// chai()




/********arrow fuction *******/
// const chai = () => {
//     let username = "hitesh"
//     console.log(this)
// }
// chai();

// const addTwo = (num1, num2) => {
//     return num1 + num2 }//{} use hoga to carly brackes likhna hi hoga varna () isme nahi

//const addTwo = (num1, num2) => (num1 + num2)

// const addTwo = (num1, num2) => { name: "chandresh" }
// console.log(addTwo(3, 4));// output is undefined
const addTwo = (num1, num2) => ({ name: "chandresh" })
console.log(addTwo(3, 4));// output is 
//name:chandresh because after wrap () now print 