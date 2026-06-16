const marvel=["thor","iron man","spiderman"]
const dc=["superman","flash","batman"]
//marvel.push(dc)
//console.log(marvel)
// const c=marvel.concat(dc)
// const c=[...marvel,...dc]
// console.log(c);
const a={
    name:"K.Sanskar"
}
const b={
    education:"B.tech"
}
const e={...a,...b}
console.log(e)

console.log(Array.from({length:5},(_,i)=>i))

