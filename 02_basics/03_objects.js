//singleton

//Object Literals
// Object.create

const mySym = Symbol("key1")

const jsUser = {
    name:"Harshit",
    "full name":"Harshit Khandelwal",
    [mySym]: "mykey1",
    age: 18,
    location: "Jaipur",
    email: "harshit@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

console.log(jsUser.email)
console.log(jsUser["name"])
console.log(jsUser["name"])
console.log(jsUser["full name"])
console.log(jsUser[mySym])

jsUser.email = "harshit@google.com"
// Object.freeze(jsUser)
jsUser.email = "harshit@microsoft.com"
console.log(jsUser)


jsUser.greeting = function(){
    console.log(`Hello Js User, ${this.name}`)
}

console.log(jsUser.greeting())


