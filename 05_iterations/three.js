// for of loop

// ["", "", ""]
// [{}, {}, {}]

const arr = [1, 2, 3, 4, 5]

for(const num of arr){
    console.log(num);
}

const greetings = "Hello World !"

for(const w of greetings){
    console.log(w);
}

// Maps

const map = new Map()
map.set(`IN`,"India")
map.set(`USA`,"United State Of America")
map.set(`FR`,"France")
map.set(`IN`,"India")

for(const [key,values] of map){
    console.log(key, ':-', values)
}

const myObject={
    'game1':'NFS',
    'game2':'SpiderMan'
}
// for(const [key,values] of myObject){
//     console.log(key, ':-', values)
// }

