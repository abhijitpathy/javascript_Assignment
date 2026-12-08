// section 1
// 1
// start undefined error end

// 2
// Error is bascically something that stops your code from runing corectly or gives you a wrong result
// its important to know how to find and fix them beacuse these with these you can debug a bug in your code or also know what is the exact bug

// 3
console.log("Application started")
// console.log(score)
console.log("Application ended")

// 4
let name = "Abhi"
// wrong version
// console.log(nme)
// correct version
console.log(name)

// 5
// displayResult()
// error message
// ReferenceError: displayResult is not defined 
// correct way
function displayResult(marks){
    console.log(marks) 
}
displayResult(87)

// section 2
// 1
// 15

// 2
// A Syntax Error happens when you write code with incorrect structure (like grammar mistakes in English).
// JavaScript cannot even start running the code.
// example of syntax error
// console.log("Hello"     
// var x = ;               
// if (true {              
// A Runtime Error happens when the code is written correctly but fails while the program is running.

// example of runtime error
//  console.log(b);                 // b is not defined
// sayHello();  
// A Logical Error happens when the code runs without any error message, but gives the wrong result because of a mistake in logic.

// 3
// syntax error
// console.log("hello")
// var x = ;
//     var x = ;
//         ^

// SyntaxError: Unexpected token ';'

// reference error 
// console.log(b)
// console.log(b)
//             ^

// ReferenceError: b is not defined

// 4
// let user = null;
// console.log(user.name)

// let num = [80,90,70]
// console.log(num.toFixed(200))
// 5
let marks1 = [10,20,30,40];
for (let i = 1; i <= marks1.length; i++) {  
    console.log(i)
}
 
// section 3
// 1
// error type is reference error where discount is not defined and at line no 9
// 2
// we should always read the full error measssage carefully beacuse it will give us the details where is our code get wrongs and with the error name we can know whats wwrong in the code 
// assignment\javascript_Assignment\07_Error-handling\Error_handling_Assignement.js:74
//     console.log(f)
//                 ^


// 3

// ReferenceError: f is not defined
//     at Object.<anonymous> (c:\Users\abhij\OneDrive\Desktop\js assignment\javascript_Assignment\07_Error-handling\Error_handling_Assignement.js:74:17)
//     at Module._compile (node:internal/modules/cjs/loader:1929:14)
//     at Object..js (node:internal/modules/cjs/loader:2060:10)
//     at Module.load (node:internal/modules/cjs/loader:1651:32)
//     at Module._load (node:internal/modules/cjs/loader:1443:12)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
//     at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
//     at node:internal/main/run_main_module:33:47

// Node.js v24.21.0

// 4
// let user = null;
// console.log(user.name);  
// console.log(user.name);  
//                  ^

// TypeError: Cannot read properties of null (reading 'name')
//     at Object.<anonymous> (c:\Users\abhij\OneDrive\Desktop\js assignment\javascript_Assignment\07_Error-handling\Error_handling_Assignement.js:103:18)
//     at Module._compile (node:internal/modules/cjs/loader:1929:14)
//     at Object..js (node:internal/modules/cjs/loader:2060:10)
//     at Module.load (node:internal/modules/cjs/loader:1651:32)
//     at Module._load (node:internal/modules/cjs/loader:1443:12)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
//     at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
//     at node:internal/main/run_main_module:33:47

// Node.js v24.21.0

// 5
// let user = null;
// console.log(user.name);  
// console.log(user.name);  
//                  ^

// TypeError: Cannot read properties of null (reading 'name')
//     at Object.<anonymous> (c:\Users\abhij\OneDrive\Desktop\js assignment\javascript_Assignment\07_Error-handling\Error_handling_Assignement.js:103:18)
//     at Module._compile (node:internal/modules/cjs/loader:1929:14)
//     at Object..js (node:internal/modules/cjs/loader:2060:10)
//     at Module.load (node:internal/modules/cjs/loader:1651:32)
//     at Module._load (node:internal/modules/cjs/loader:1443:12)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
//     at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
//     at node:internal/main/run_main_module:33:47

// Node.js v24.21.0
// correct way
let user = null;
console.log(user) 

// section 4
// 1
// console.log("this line will not run")
// console.log("program continues")

// 2
// the purpose of try catch is to verify that does the code comntain any error or not and if it contain then also it should do any interfere with other code whille running
//  when an error occur the code inside the try block doest run it directly goes to the catch block
// 3
try{
    console.log(userName)
}catch(err){
    console.log("userNmane is not defined")
}

// 4
try {
  let num = null;
  console.log(num.toFixed(2));
} catch (error) {
  console.log("Error message:", error.message);
}

// 5
try{
    console.log(parseInt("hello"))
}catch(err){
    console.log("please neter a valid number")
}

// section 5
//1
// Finally runs
// From try 

// 2
// Even if you return from try or catch, the finally block still runs before the function actually returns.

// 3
try {
  let user = 'Ashis';
  console.log(user)
} catch (error) {
  console.log(error.message)
} finally {
  console.log("code runs inside the finally block")
}
console.log("end")

// 4
 try {
    console.log(username);
  } catch (err) {
    // console.log(err.message);
    throw err;
  } finally {
    console.log("cleanup completed")
  }
// 5
console.log("task started")
try{
    let u = "users"
    console.log(n)
}catch(err){
    console.log(err.message)
}finally{
    console.log("task finished")
}

// 6
// 1
// caught :Invalid output

// 2
// the purpose of the throw keyword is to throw error intensionally , to check their code is correct or not or even the catch statement is wrong also

// 3
try {
  var marks = parseInt("ABC");  // invalid number
  if (isNaN(marks)) {
    throw "Invalid marks";
  }
  console.log("Marks:", marks);
} catch (error) {
  console.log("Error:", error);
}
// 4


