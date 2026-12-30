function sayMyName() {
    console.log("c");
    console.log("h");
    console.log("a");
    console.log("n");
    console.log("d");
    console.log("r");
    console.log("e");
    console.log("s");
    console.log("h");
}
//sayMyName(); 

// function sumToNumbers(num1, num2) {
//     console.log(num1 + num2);
// }

//sumToNumbers (45, 67);//print 112 becuse sum of two numbers

//sumToNumbers(3, "a");//print 3a 

//sumToNumbers(5, true);//print 6 becuse true equel to 1 and false after print 5 now false equel to 0 print 5

//sumToNumbers(5,null);// print 5 why not becuse null asnwome eqoule to zero

function sumToNumbers(num1, num2) {
    let result = num1 + num2;
    return result;// iske baad ham koi bhi value print nahi kare sakte kyu ham value return kar diye hai


}

const result = sumToNumbers(56, 90);
// console.log(result);

function loginUserMessage(username) {
    // if (username == undefined) {
    //     console.log("please enter the number");
    // }
    /*******both are same********/

    if (!username) {
        console.log("please enter the number");
    }
    return `${username} just logged in`;
}
console.log(loginUserMessage());

