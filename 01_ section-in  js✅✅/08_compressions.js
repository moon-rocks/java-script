// console.log(2 > 1);// this will print the value of 2>1 which is true
// console.log(2 < 1); // this will print the value of 2<1 which is false
// console.log(2 >= 1);// this will print the value of 2>=1 which is true
// console.log(2 <= 1);// this will print the value of 2<=1 which is false
// console.log(2 == 1);// this will print the value of 2==1 which is false
// console.log(2 != 1); // this will print the value of 2!=1 which is true
// console.log("2" > 1); // this will print the value of "2">1 which is true because "2" is converted to the number 2 before the comparison


console.log(null > 0);// this will print the value of null>0 which is false because null is converted to 0 before the comparison
console.log(null == 0);// this will print the value of null==0 which is false because null is only equal to undefined and not equal to any other value
console.log(null >= 0);// this will print the value of null>=0 which is true because null is converted to 0 before the comparison and 0>=0 is true

console.log(undefined > 0);// this will print the value of undefined>0 which is false because undefined is converted to NaN before the comparison and any comparison with NaN is false        
console.log(undefined == 0);// this will print the value of undefined==0 which is false because undefined is only equal to null and not equal to any other value
console.log(undefined >= 0);// this will print the value of undefined>=0 which is false because undefined is converted to NaN before the comparison and any comparison with NaN is false
// is comparison ko avoid karna chahiye because it can lead to unexpected results and bugs in the code, it is better to use strict equality operator (===) instead of loose equality operator (==) to avoid type coercion and get more predictable results.