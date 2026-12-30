const coding = ["js", "java", "python", "ruby"]
const values = coding.forEach((item) => {//for.Each value return nahi karta hai
    // console.log(item);

})

//console.log(values);
const myNums = [1, 2, 3, 4, 5, 6, 8, 9, 39, 80, 0]
// const newNums = myNums.filter((num) => { return num > 5 })// scope use karte hai to hamme return lihna hoga 
// console.log(newNums)


const newNums = []
myNums.forEach((num) => {
    if (num > 4) {
        newNums.push(num)
    }
})

console.log(newNums);