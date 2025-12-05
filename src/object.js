//we can use object inside another object

//let data={//1st object
//"name":"ajay",
//"age":18,
//"branch":{
//"coreB":"cse",
//"domainB":"AIML"
//}
//}
//console.log(data.branch.coreB)//data-outer object name,branch-inner object name,coreB-attrivute name

//we can use function inside object

//let data={//1st object
//"name":"ajay",
//"age":18,
//"branch":{
//"coreB":"cse",
//"domainB":"AIML",
//demo(){
//console.log("hello js")
//}
//}
//}
//console.log(data.branch.demo())//data-outer object name,branch-inner object name,coreB-attrivute name

//let data={//1st object
//"name":"ajay",
//"age":18,
//"branch":{
//"coreB":"cse",
//"domainB":"AIML",
//"demo":function(){ // anonymous func
//console.log("hello js")
//}
//}
//}
//console.log(data.branch.demo)//data-outer object name,branch-inner object name,coreB-attrivute name

let data={// 1st object creation
"name":{
"firstname":"jeevitha",
"lastname":"b y"
},
"branch":{
"CSE":"AIML,AIDS",
"MECH":"Robotics"
}
}


console.log(data.name.firstname)//data-outer object name,branch-inner object name,coreB