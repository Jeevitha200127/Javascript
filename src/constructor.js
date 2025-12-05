let demo={
name:"jeevitha",
branch:"cse",
address:{
         pin:123456,
         city:"bangalore"
         }
}
//console.log(demo.address.city)
class demo1
{
 constructor(name,age,demo)
 {
 this.name=name;
 this.age=age;
 this.demo=demo;
 }
 details()
 {
  return `${this.name} ${this.age} ${this.demo.name} ${this.demo.branch}`;
 }
}
let obj=new demo1("abc",18,demo)
console.log(obj.details())