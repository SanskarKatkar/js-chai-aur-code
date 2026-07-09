// const s=Symbol("key");
// const username={
//     name:"sam",
//     [s]:"key",
//     age:21,
//     education:["shs","sr Dhruva","sru"],
//     native:{
//         city:"satara",
//         village:"kukudwad"
//     }
// }
// username.greeting=function(){
//     console.log(`hello ${this.name}`)
// }
// console.log(username)
// console.log(username.education[0])
// console.log(username.native.village)
// console.log(typeof s)
// console.log(username.greeting())

const s=Symbol("key");
const username={
    name:"sam",
    [s]:"key",
    age:21,
    education:["shs","sr Dhruva","sru"],
    native:{
        city:"satara",
        village:"kukudwad"
    }
}
username.greeting=function(){
    console.log(`hello ${this.name}`)
}

const obj2={
    favouritefood:"paneer biryani",
    nationality:"indian"
}

const newobject=Object.assign({},username,obj2)
const newobject2={...username,...obj2}
console.log(newobject)
console.log(newobject2)
console.log(Object.keys(username))
console.log(Object.values(username))
console.log(Object.entries(username))
console.log(Object.hasOwn(username,"native"))
console.log("native" in username)
console.log(Object.getOwnPropertyNames(username))

