const person={
    name:"sam",
    age:18,
    stays:"warangal",
    native:"maharastra",
    studying:"yes",
    favfood:["idli","dosa","vada"],
    personalinfo:{
        mothername:"suvarna",
        fathername:"anil"
    },
    "married":"no"
}
console.log(person.personalinfo.mothername)
console.log("personalinfo" in person)
console.log(Object.keys(person))
console.log(Object.values(person))
let a=Object.entries(person)
console.log(a)
console.log(Object.fromEntries(a))
console.log(Object.hasOwn(person,"name"))
console.log(Object.is(NaN,NaN))
console.log(Object.getOwnPropertyNames(person))
const c=Object.create(person)
console.log(c)const person={
    name:"sam",
    age:18,
    stays:"warangal",
    native:"maharastra",
    studying:"yes",
    favfood:["idli","dosa","vada"],
    personalinfo:{
        mothername:"suvarna",
        fathername:"anil"
    },
    "married":"no"
}
console.log(person.personalinfo.mothername)
console.log("personalinfo" in person)
console.log(Object.keys(person))
console.log(Object.values(person))
let a=Object.entries(person)
console.log(a)
console.log(Object.fromEntries(a))
console.log(Object.hasOwn(person,"name"))
console.log(Object.is(NaN,NaN))
console.log(Object.getOwnPropertyNames(person))
const c=Object.create(person)
console.log(c)

