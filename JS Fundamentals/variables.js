//1. var: old way of declaring variables
//ES6
//Scope:variable is declared with var
//functionally or locally you can declare it + you can declare it globally

var x = 10; //global scope
function test(){
    var y = 20; //local scope
}
console.log(x); //10
//console.log(y); //ReferenceError: y is not defined

var pop = "hi javascript";
function rel(){
    var top = "hello javascript";
    console.log(top);
}
rel();
console.log(pop); 
//console.log(top);

//redeclaring variable with var is allowed

var browser = "chrome";
var browser = "firefox"; 
browser = "edge"; //reassigning variable with var is allowed
console.log(browser);


var g;
console.log(g); //undefined
g = "GitHub";
console.log(g); //GitHub

//issue with var
var flag = "hey naveen";
var t1 = 4;

if(t1>3){
    var flag = "hey tom";
}
console.log(flag); 

//let :
//scope : block scope {}

 let m = "hey naveen";
 let time = 4;
 if(time>3){
    let mesg = "hey how are you";
    console.log(mesg);
 }
 //console.log(mesg);
 console.log(m);

 let len = 4;
 len = 5;
 console.log(len); //5

 //redeclaring variable with let is not allowed

 //const :
 const mg = "hey ravi";
 //mg = "hey tom"; 
 console.log(mg);

 const days = 7;
 //days = 10;
 console.log(100 * days); //700

 const p = "hey tom" ;
 console.log(p); //hey tom










