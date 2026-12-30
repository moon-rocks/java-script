// Dates 
let myDate = new Date();
// console.log(myDate.toString());// this will print the current date and time in the format "Wed Jun 19 2024 12:00:00 GMT+0000 (Coordinated Universal Time)"

// console.log(myDate.toLocaleString());
// // this will print the current date and time in the local format, it will vary based on the user's locale settings, for example in the US it will print "6/19/2024, 12:00:00 PM" and in India it will print "19/6/2024, 12:00:00 PM"

// console.log(myDate.getFullYear()); // this will return the current year which is 2024
// console.log(myDate.getMonth()); // this will return the current month which is 5 (months are zero-indexed, so January is 0, February is 1, and so on)
// console.log(myDate.getDate()); // this will return the current date which is 19
// console.log(myDate.getDay()); // this will return the current day of the week which is 3 (days are zero-indexed, so Sunday is 0, Monday is 1, and so on)
// console.log(myDate.getHours()); // this will return the current hour which is 12
// console.log(myDate.getMinutes()); // this will return the current minutes which is 0
// console.log(myDate.getSeconds()); // this will return the current seconds which is 0
// console.log(myDate.getMilliseconds()); // this will return the current milliseconds which is 0
console.log(myDate.toTimeString());

