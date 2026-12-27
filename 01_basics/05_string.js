const name = "harshit"
const repoCount = 50

console.log(name+repoCount);

console.log(`Hello My Name is ${name} and my repo count is ${repoCount}`)

const gameName = new String('harshit-khandelwal-20')
console.log(gameName.toUpperCase)
console.log(gameName.indexOf('t'))
console.log(gameName.charAt(1))

const newString = gameName.substring(0,4)
console.log(newString);

const anotherString = gameName.slice(-7,4);
console.log(anotherString);

const newStringOne = "   hitesh   "
console.log(newStringOne)
console.log(newStringOne.trim())

const url = "https://harshit.com/harshit%20khandelwal"

console.log(url.replace('%20', '-'))

console.log(url.includes('SUNDAR'));

console.log(gameName.split('-'))

