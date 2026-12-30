(function chai() {
    //named IIFE
    console.log("hello, world!");
})//global scope ke polution ko hatane ke liye iife ka use kiya hai 
    ();// output hello, world! yaha semecolan ks use hota hai nahi pata nahi chalta hai code kaha khatam ho raha hai

(() => {
    console.log("DB connected")
})(); // output is DB connected

//two or more than IIFE likne ke liye semicolan ka use karte hai
((name) => {
    //unnamed IIFE
    console.log(`${name}`)
})(`chandresh`); // output is chandresh yese bhi likh sakte hai
