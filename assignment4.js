// Basic functions
function sayHi(){
    console.log("Hi there")
}

sayHi()

function welcomeUser(name){
    console.log("Welcome " + name)
}
welcomeUser("Rodger")
welcomeUser("Maggy")
welcomeUser("Niko Kadi")

// Parameters and Return

function sum(quantity1,quantity){
    return quantity1+quantity
}
let total = sum(500,740)

console.log(total)


function calculateBMI(weight,height){
    return weight/(height*height)
}
let bmi = calculateBMI(70,1.5)
console.log(bmi)

// arrow functions
// function square(num){
//     console.log(num*num)
// }

const square = ((num)=>{
    console.log(num*num)
})

const checkMarks= ((marks)=>{
    if(marks>=50){
        console.log("Pass")
    }else("Fail")
})
checkMarks(55)

//callbacks
function orderFood(food,callback){
    console.log("Ordering "+ food)
    callback()
}
orderFood("Pizza",()=>{
    console.log("Food delivered")
})

//Asynchronous js
console.log("Start")

setTimeout(()=>{
    console.log("Loading complete")
},3000)


console.log("End")


//promise
const checkPromise = new Promise((resolve,reject)=>{
    const success = true
    if(success){
        resolve("Payment sucessful")
    }else{
        reject("Payment failed")
    }
})
checkPromise
.then((message)=>console.log(message))
.catch((error)=>console.log(error))

//advanced array methods

//map()
let prices = [100,200,300,400]

let triple = prices.map((pricr)=>{
    return pricr*3
})
console.log(triple)

//filter()
let ages = [12,18,25,16,30]

let above18 = ages.filter((age)=>{
    return age>=18
})

console.log(above18)

//find()

let scores = [45,67,89,32,76]

let above70 = scores.find((score)=>{
    return score>=70
})

console.log(above70)