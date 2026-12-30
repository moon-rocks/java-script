const account_id = 14453;// this is a constant variable
let account_email = "john.doe@example.com";// this is a variable that can be changed
let account_password = "John Doe";// this is a variable that can be changed
account_city = "jaipur";// this is a variable that can be changed
let account_state;

//account_id = 2;// this will give error because account_id is a constant variable
account_email = "chandresh@2016gmail.com";// this is allowed because account_email is declared with let
account_password = "chandresh";// this is allowed because account_password is declared with let
account_city = "madhubani";// this is allowed because account_city is declared with let
// console.log(account_id);
// console.log(account_email);
// console.log(account_password);
// console.log(account_city);
// console.log(account_state);
console.table([account_id, account_email, account_password, account_city, account_state]);// this will print the variables in a table format
