const course = {
    name: "javascript",
    price: 999,
    instructor: "chandresh",
}
// console.log(course.name);// this will print "javascript" in the console. We can access the properties of an object using dot notation.

// console.log(course["price"]);// this will print 999 in the console. We can also access the properties of an object using bracket notation.  

// const { instructor } = course;
// console.log(instructor);// this will print "chandresh" in the console. We can also use destructuring to access the properties of an object. Destructuring is a convenient way to extract values from objects and arrays.


const { instructor: ins } = course;

console.log(ins);// this will print "chandresh" in the console. We can also use destructuring to access the properties of an object and assign it to a new variable name. In this case, we are assigning the value of instructor property to a new variable called ins.

{


}