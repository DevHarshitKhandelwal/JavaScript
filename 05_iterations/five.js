const coding = ["Js", "ruby", "java", "python", "cpp"]

// coding.forEach((val)=>{
//     console.log(val)
// } )


// function printMe(item){
//     console.log(item)
// }

// coding.forEach(printMe)


// coding.forEach((item, index, arr)=>{
//     console.log(item, index, arr)
// })

const myCoding = [
    {
        languageName : "javascript",
        languageFileName : "js"
    },
    {
        languageName : "JAVA",
        languageFileName : "JAVA"
    },
    {
        languageName : "Python",
        languageFileName : "py"
    }
]

myCoding.forEach((lang)=>{
    console.log(lang.languageName)
    console.log(lang.languageFileName)
})