// console.log(2>1);
// console.log(2>=1);
// console.log(2<1);
// console.log(2==1);
// console.log(2!=1);

console.log("2">1);//make sure datatype same
console.log("02">1);//typescript give us just strict rules.

console.log(null>0);//false
console.log(null==0);//false
console.log(null>=0);//true//conversion problem?

/*the reason it that an equality check == and comparisons >,<,>=,<=
  work differently
  comparisons convert null to a number , treating as a 0.
  That's why (null>=0) is true and null>0 false.
  */

  //always false
console.log(undefined==0);
console.log(undefined<0);
console.log(undefined>0);

//strict check
//  ===

console.log("2"=2);//
//console.log("2"===2); // error:  also check datatype

//null and undefined can be make u confused !



