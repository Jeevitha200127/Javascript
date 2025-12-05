
//<!--anonymous func-->
//const demo=function(name,age){//no function name called with the help of variable name
//console.log(name,age)
//}
//demo("jee",16)

////<--lamda func-->
//const demo=(name,age)=>console.log(name,age)
//demo("je",6)

//constructor function
function Person(name,age){
this.name=name;
this.age=age;
}
let demo=new Person("kavya",23)
console.log(demo.name,demo.age)

////default function
//function Person(name,age=9)
//{
//console.log(name,age)
//}
//Person("ajay")

