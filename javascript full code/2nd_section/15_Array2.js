const marvelHeroes = ["thor", "ironman", "hulk", "captain america"];

const dcHeroes = ["superman", "batman", "wonder woman", "flash"];

// marvelHeroes.push(...dcHeroes);
// console.log(marvelHeroes); // this will return ["thor", "ironman", "hulk", "captain america", "superman", "batman", "wonder woman", "flash"]

// const allHeroes = marvelHeroes.concat(dcHeroes);// this will return a new array containing all the elements of marvelHeroes and dcHeroes and print ["thor", "ironman", "hulk", "captain america", "superman", "batman",

// const allHeroes = [...marvelHeroes, ...dcHeroes];// this will return a new array containing all the elements of marvelHeroes and dcHeroes and print ["thor", "ironman", "hulk", "captain america", "superman", "batman",
// console.log(allHeroes); 

// const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];

// const real_another_array = another_array.flat(Infinity);// this will return a new array containing all the elements of another_array and flatten it to any level of nesting and print [1, 2, 3, 4, 5, 6, 7, 6, 7, 4, 5]
// console.log(real_another_array);

let array1 = [1, 2, 3];
console.log(Array.isArray(array1)); // this will return true because array1 is an array

console.log(Array.isArray("hello")); // this will return false because "hello" is a string and not an array

console.log(Array.from("hello")); // this will return a new array containing the characters of the string "hello" and print ["h", "e", "l", "l", "o"]

console.log(Array.from({ name: "chandresh" }));// this will return a new array containing the characters of the string "chandresh" and print ["c", "h", "a", "n", "d", "r", "e", "s", "h"]


let value1 = 45;
let value2 = 56;
let value5 = 78;

console.log(Array.of(value1, value2, value5)); // this will return a new array containing the values of value1, value2 and value5 and print [45, 56, 78]