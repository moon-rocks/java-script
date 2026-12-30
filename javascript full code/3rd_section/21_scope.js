let a = 300;

if (true) {
    let a = 10;
    const b = 20;
    let c = 30;
    console.log("inner", a);//this is a block scope function
}

// console.log(a);
// console.log(b);
console.log(a);//this is global scope function 

