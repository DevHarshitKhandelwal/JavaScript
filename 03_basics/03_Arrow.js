const user={
    username:"Harshit",
    price:999,
    welcomeMessage:function(){
        console.log(`${this.username}, welcome to website`)
        console.log(this)
    }
}
// user.welcomeMessage()

// user.username="Vinit"
// user.welcomeMessage()
// console.log(this) => {}

// function chai(){
//     let username="Harshit"
//     console.log(this.username)
// }

// chai()

const chai=()=>{
    let username="Harshit"
    console.log(this)
}
// chai()

const add = (a,b)=>a+b
console.log(add(3,4,5))

const myArray = [2,4,2,4,6,3]

// myArray.forEach(()=>{

// })



