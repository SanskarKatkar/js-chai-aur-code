const arr=[1,2,3,4,5,6]
const [a,,,,,b]=arr
console.log(a,b)
const [r,e,c,,,,d=10]=arr
console.log(r,e,c,d)

const car={
    name:"bmw",
model:"x5",
color:"black",
engine:"v8",
price:1000000,
owner:{
    Name:"sam",
    age:18,
    native:"maharastra"
}
}
const {name: Myname,model,owner :{Name,age,native}}=car
console.log(Myname,Name,age,native)
console.log(car.owner)