const mysmb=Symbol("mykey")
const person={
    [mysmb]:"mykey",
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
console.log(person)
console.log(person.personalinfo)//here we can access property of an object if key not in double quotes
person.gender="male"//added a property
// console.log(person)
// person["favcric"]="rohitsharma"
// console.log(person)
// console.log(person.favcric)
// console.log(person.married)
// console.log(typeof mysmb)
person.city=function(){
    return{
    name:"satara",
    dist:"satara"
    }
}
console.log(person.city())
person.fullname=function name(){
        console.log(`katkar ${this.name}`)
}
console.log(person.fullname())
console.log(person)
