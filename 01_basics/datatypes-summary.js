// Primitive

// 7 types : String, Number, Boolean, null, undefined, , Symbol, BigInt

const score = 100
const scoreValur = 100.2

const isLoggedIn = false
const outsideTemp =  null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')
console.table([id, anotherId, id===anotherId])

const bigNumber = 345698745798574985798579857349857987575977n




// Reference  (Non Primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "Krish", "Doga"]
let myObj={
    name:"Harshit",
    age:22,
}
const myFunction = function(){
    console.log("Hello World");
    
}
console.log(typeof(myObj))


//=====================================================

//stack(Primitive), Heap(Non-Primitive);

let myYtMain = "harshit"

let anotherName = myYtMain
anotherName = "huiii"

let user = {
    email:"user1@gmail.com",
    upi:"user@ybl"
}



let userTwo = user;

userTwo.email = "hui@gmail.com";
console.log(user);

console.log(user);