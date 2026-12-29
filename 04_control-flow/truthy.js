const userEmail = "harshit@gmail.com"

if(userEmail){
    console.log("Got the use email")
}else{
    console.log("Don't have user email")
}


//falsy values

// false, 0, -0, BigInt 0n, "", null, undefined, NaN

// true values

// "0", 'false', " ", [], {} function(){}, >0

// if(userEmail.length===0){
//     console.log("Array is empty")
// }

const emptyObj ={}
if(Object.keys(emptyObj)){
    console.log("Object is empty")
}

//Nullish Coalescing Operator (??): null undefined

let val1;

// val1 = 5 ?? 10
// val1 = null ?? 10
//val1 = undefined ?? 15

val1 = null ?? 10 ?? 20


console.log(val1)

// Terniary Operator

// condition ? true : false

const iceTeaPrice = 100

// iceTeaPrice <=80 ? console.log("Less then 80") : console.log("More then 80")


