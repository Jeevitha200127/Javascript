const axios=require('axios')
try{
axios.get("https://jsonplaceholder.typicode.com/albums")
.then(response=>{
console.log(response.data)
})
}
catch(error){
console.log(error)
}
