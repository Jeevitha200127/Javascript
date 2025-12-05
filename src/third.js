
//without return
function demo()//function definition
{
console.log("javascript")// without return
}
demo()  //function call

//with retrurn
function demo()
{
return "jeevi" // return
}
let r=demo()
console.log("result:"+r)

//with parameter without return
function Person(name,age){
console.log(name,age)
}
Person("kavya",12)

//with parameter with return
function Person(name,age)
{
return `person name is ${name} and age is ${age}`;
}
let r1=Person("ajay",1)
console.log(r1)

