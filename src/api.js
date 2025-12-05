
//"Through JavaScript we are fetching data from a URL, converting it to JSON, and printing it.”
fetch("https://jsonplaceholder.typicode.com/posts")
.then(response=>response.json())//here ontr
.then(json=>console.log(json))
.catch(error=>console.log(error))

//through asynch and await we fetching data from a URL, converting it to JSON, and printing it.”
//async function demo()
//{
//let response=await fetch("https://jsonplaceholder.typicode.com/albums")
//let data=await response.json()
//console.log(data)
//}
//catch(error)
//{
//console.log(error)
//}
//}
//demo()