function one() {
    const username = "chandresh"
    function two() {
        const website = "youtube";
        //console.log(username);
    }
    //console.log(website);
    two();
}
//one(); 

if (true) {
    const username = "Aayush kumar "
    if (username === "Aayush kumar") {
        const website = " youtube";
        console.log(username + website);
    }
    // console.log(website)

}
//console.log(username);


/***************interseting***************/
console.log(addone(5))

function addone(num) {
    return num + 1
}

//console.log(addTwo(5))//wrong decalereation

const addTwo = function (num) {
    return num + 2;
}
addTwo(5)