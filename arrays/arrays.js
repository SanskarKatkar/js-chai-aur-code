// const arr=[1,2,3,4,5]
// console.log(arr.push(6))
// console.log(arr)
// const a=arr.slice(1,2)
// const b=arr.splice(1,2,10)
// console.log(a)
// console.log(b)
// console.log(arr)
const arr=[1,2,3,4,5]
const arr2=[8,90,99,88]
console.log(arr.map(n=>n*2))
console.log(arr.filter(n=>n>2))
console.log(arr.reduce((a,b)=>a+b,0))
const c=arr.join("*")
console.log(c)