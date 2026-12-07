//primitive 
//7types: String,Number,Boolean,null(empty) not 0 its like nothing return, undefined ,symbol <unique>,BigInt <very big value> 


const score = false
const number34="yoyo"
//JS is a dynamic type language we dont need to defined the datatype .




const score11 = 111;
const scoreValue = 1000.5

const isLoggedIn = false 
const outsideTemp = null
let userEmail;

//even we provide the same value it can treat them separately .

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id==anotherId);//false

const bigNumber = 463728468723867432n //become big int 




//reference (Non - premitive) 
//Array, objects , Functions 

//Array
const heros = ["shaktiman","naagraj","doga"]

//object  {key:value,}

//object declaration: 
/*

{
    name0 :"chain",
    age0 :21,
}

*/

//assign object into the variable
myData={
    name:"chain",
    age:21
}

//function is also treated like variable in JS.
// define : function(){}

const myFunction = function(){
    console.log("Hello,have a time!")
}

console.log(myFunction);
console.log(typeof(myFunction));//function(its a function object)

//type of all the variables ?? return type of all of them.

//++++++++++++++++++++++Memory+++++++++++++++++++++++


//stack(Primitive), heap(non - premitive type)

let myYoutubeName = "chaindotcom"

let anotherName = myYoutubeName
anotherName = "CHAINDOTCOM"

console.log(anotherName);   


let userOne = {
    email: "chain@google.com",
    upi:"user@ybl"
}

let userTwo = userOne
userTwo.email="CHAIN@GOOGLE.COM"

console.log(userOne.email);
console.log(userTwo.email);