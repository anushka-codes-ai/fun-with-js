//alphanumeric
let score = "33abc"

console.log(typeof score);
console.log(typeof(score));

let valueInNumber = Number(score)
console.log(typeof(valueInNumber));
console.log(valueInNumber); //NaN (speicial type)


//null
let score2=null
console.log(typeof score2);//object
console.log(typeof(score2));

let valueInNumber2 = Number(score2)
console.log(typeof(valueInNumber2));//number
console.log(valueInNumber2);//0


//undefined 

let score3=undefined
console.log(typeof score3);//undefined
console.log(typeof(score3));

let valueInNumber3 = Number(score3)
console.log(typeof(valueInNumber3));//number
console.log(valueInNumber3);//NaN

//boolean

let score4=true
console.log(typeof score4);//boolean
console.log(typeof(score4));

let valueInNumber4 = Number(score4)
console.log(typeof(valueInNumber4));//number
console.log(valueInNumber4);//1

//string

let score5="CHAIN"
console.log(typeof score5);//string
console.log(typeof(score5));

let valueInNumber5 = Number(score5)
console.log(typeof(valueInNumber5));//number
console.log(valueInNumber5);//NaN

//NaN is a type of number but it is not a number. It is a special type of number which indicates that the value is not a valid number.




//conversion to boolean
let isLoggedIn = 1

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn); //true


let isLoggedIn2 = 0

let booleanIsLoggedIn2 = Boolean(isLoggedIn2)
console.log(booleanIsLoggedIn2); //false

let isLoggedIn3 =""
let booleanIsLoggedIn3 = Boolean(isLoggedIn3)
console.log(booleanIsLoggedIn3);//false

let isLoggedIn4 ="CHAIN"
let booleanIsLoggedIn4 = Boolean(isLoggedIn4)
console.log(booleanIsLoggedIn4);//true

// 1= true
// 0= false
// ""= false
// "CHAIN"= true
// null= false
// undefined= false


let someNumber = 33
let stringNumber = String(someNumber)
console.log(stringNumber);// 33 = look like a number but it is a string
console.log(typeof stringNumber);//string       


//************operations**************//

let value = 3
let negvalue = -value 
console.log(negvalue);

console.log(2+2)
console.log(2-2)
console.log(2*2)
console.log(2/2)
console.log(2**3)
console.log(2%3)

let str1 ="chain"
let str2 = " welcome"

let str3 = str1+str2
console.log(str3);

console.log("1"+2);//12
console.log(1+"2");//12
console.log("1"+2+2);//122
console.log(1+2+"2"); //32

console.log(3+4*5%3); // solving okay but practically we should use brackets to avoid confusion

// production-> readablility

console.log(true)//true
console.log(+true)// confusion code //1

// console.log(true+) // error

console.log(+"")//0 // tricky conversion but not doo! 

let num1,num2,num3 

num1=num2=num3 = 2+2
//smart // coding need readablility

let gameCounter = 100
gameCounter++;
console.log(gameCounter);
let gameCounter1 = 100
gameCounter1++;
console.log(gameCounter1);
//prefix -> increment first 
//postfix -> after usage value increase.
//do read othrewise u cant see the changes.













