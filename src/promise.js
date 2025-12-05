const demo=()=>{
return new Promise((resolve,reject)=>{
setTimeout(()=>{
resolve("Data updated success");
},10000)
})
}
demo()
.then(data=>(console.log(data)})
.catch(error=>{console.log(error)})

//
//async function demo1()
//{
//let data=await demo()
//console.log(data)
//}
//demo1()