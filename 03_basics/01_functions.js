function sayMyName(){
    console.log("H")
    console.log("A")
    console.log("R")
    console.log("S")
    console.log("H")
    console.log("I")
    console.log("T")
}
// sayMyName()


function addTwoNumber(num1, num2){
    // console.log(num1+num2);
    return num1+num2
    
}
const result=addTwoNumber(2,5)
// console.log(result)

function loginUserMessage(username="Harshit"){
    if(!username){
        console.log("Please enter a username")
        return
    }
    return `${username} just logged in`
}

// console.log(loginUserMessage("Harshit"))
// console.log(loginUserMessage())

function calculateCartPrice(...num1){

    return num1;
}

// console.log(calculateCartPrice(200,400,500,600,300))

const user = {
    username :"Harshit",
    price:199
}

function handleObject(anyobject){
    console.log(`Username: ${anyobject.username} and price is ${anyobject.price}`)
}  
// handleObject(user)
handleObject({
    username:"Vinit",
    price:399
})

const myNewArray = [200,400,24900]

function returnSecondValue(getArray){
    return getArray[1]
}
console.log(returnSecondValue(myNewArray))