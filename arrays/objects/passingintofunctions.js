//passing array
function printArray(array){
    console.log(array)
}
const arr=[2,3,4,5,6]
printArray(arr)

function accesselementofarray(arr){
    return arr[0]
}
console.log(accesselementofarray(arr))

function calculateprice(a,...price){
    let count=0
    for (i=0;i<price.length;i++){
        count+=price[i]
    }
    return count
}
console.log(calculateprice(10,20,30))

//passing object
const username={
    name:"sam",
    age:21,
    native:"Maharastra"
}

function userdetails(user){
    console.log(`username:${user.name} age:${user.age} native:${user.native}`)
}
userdetails(username)

function topdj({name,city}){
    console.log(`top sound ${name} from city:${city}`)
}
topdj({
    name:"ap plus",
    city:"kuroli"
})