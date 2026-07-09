function add({a,b=10}){
    return `a is ${a} and b is ${b}`
}
let c=add({a:45,b:50})
console.log(c)

function userlogin(username){
    if(!username){
        console.log("please enter username")
        return 
    }
    console.log(`welcome ${username}`)

}
userlogin("")