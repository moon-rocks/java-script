// for loop

// for (let i = 0; i <= 10; i++) {
//     const element = i;
//     if (i == 5) {
//         console.log("7 is best number");

//     };
//     console.log(element)
/* output
0
1
2
3
4
7 is best number
5
6
7
8
9
10  */


// for (let i = 1; i <= 5; i++) {
//     //console.log(`outer loop value :${i}`);
//     for (let j = 1; j <= 10; j++) {
//         //console.log(`inner loop value ${j} and inner loop ${i}`);
//         console.log(i + '*' + j + ' = ' + i * j);//must thing ye line yaar gajab hai na
//     }


// }
// Array use in loop3
// let myarray = ["flash", "batman", "superman"]

// for (let index = 0; index < myarray.length; index++) {
//     const element = myarray[index];
//     console.log(element);

// }
// break statement
// for (let i = 0; i < 10; i++) {
//     if (i === 5) {
//         console.log("defeact 5");
//         break;//use to break
//     }
//     console.log(`this will be print ${i}`);


// }

// continue statemnt
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        console.log("Detected 5");
        continue;// use to skip 
    }
    console.log(`this will be print ${i}`);


}
