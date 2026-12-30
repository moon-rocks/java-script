//high order in looop 

// for of 
// [{},{},{}]
// const arr = [1, 2, 3, 4, 5]// yar best loop hai to 
// for (const num of arr) {
//     console.log(num)
// }

const greetings = "hellow world"
for (const str of greetings) {
    // console.log(str)
}


const map = new Map()
map.set('USA', "united state of america");
map.set('in', "india")
map.set('USA', "united state of america");//not print beacacuse use to print uniqie value a single time
//console.log(map)

// for (const [key, value] of map) {
//     // console.log(key, ':-', value)
// }//[,value] use to printf value 
// for in loop
// const MyObject = {
//     Js: "java script",
//     CPP: "c++",
//     rb: "rubby",
// }
// for (const key in MyObject) {
//     console.log(`${key} is shortkut of ${MyObject[key]}`)
// }

// for each loop is most important loop

//const coding = ["js", "rubby", "java", "python", "cpp"]
// coding.forEach(function (val) {
//     console.log(val);
// }

// coding.forEach((item) => {
//     console.log(item)
// });

// function printMe(itme){
//     console.log(itme)
// }
// coding.forEach(printMe)


const myCoding = [
    {
        languageName: "java script",
        languageFilename: "js"
    },
    {
        languageName: "java",
        languageFilename: "java"
    },
    {
        languageName: "python",
        languageFilename: "py"
    }
]
myCoding.forEach((item) => {
    console.log(item.languageName);
})
