let array=[1,2,3,4,5,6]
//console.log(array,typeof(array))
//for(i=0;i<array.length;i++){
//console.log(array[i])
//}
//array.forEach(i=>console.log(i))

////filter method
//let demo1=array.filter(i=>i%2==0)
//console.log(demo1)
////map
//let demo2=demo1.map(i=>i+2)
//console.log(demo2)
////reduce
//let demo3=demo2.reduce((a,b)=>a+b)
//console.log(demo3)



// using normal function
function demo(arr) {
let demo1=array.filter(i=>i%2==0)
console.log(demo1)


}

// function call
demo(array);

//// Step 2: add 2 to each number
//    let demo2 = demo1.map(i => i + 2);
//    console.log("After map:", demo2);
//
//    // Step 3: reduce to sum
//    let demo3 = demo2.reduce((a, b) => a + b);
//    console.log("After reduce (sum):", demo3);
