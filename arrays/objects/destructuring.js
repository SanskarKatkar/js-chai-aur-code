const fruits=['apple', 'banana', 'cherry', 'date'];
// const [a,b,...rest]=fruits
// console.log(a,b,rest)


const cars=['swift','bmw','benz']
const [a,newcar='gwagon']=cars
console.log(a,newcar)

const user={
    name:'ram',
    city:'karad',
    business:'gold and silver'
}

const {name:n,city:c,business:b}=user
console.log(n,c,b)