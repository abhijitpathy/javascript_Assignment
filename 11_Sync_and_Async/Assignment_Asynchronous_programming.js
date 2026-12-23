// Section A
// 1
// Synchronous execution is defined as reading line by line , it supports blocking whereas asynchronous execution run by the time each statement take and it doest support blocking
// ex:-sync
// // // function greet(){
// //     console.log("Hi, good morning")
// // }
// // function welcome(){
// //     console.log("Hi,welcome a;;")
// // }
// // welcome()
// // greet()
// ex:- Async
// // console.log(1) 
// // setTimeout(function(){
// //     console.log(2)
// // },3000)
// // console.log(3)

// 2
// Blocking behaviour means to block the execution of the next code until the current one is not completly executed, its a problem beacuse it disrupts the user experience and responsiveness

// 3
// We need asynchronous programming to stop the blocking behaviour through which our ui can be more efficient and responsive, best  example is when does the youtube text shows first then the videos loads

// section b
// 4
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");

setTimeout(() => {
  console.log("D");
}, 1000);

console.log("E");

// Acebd

// 5
console.log("Start");

setTimeout(() => {
  console.log("Timeout 1");
}, 2000);

setTimeout(() => {
  console.log("Timeout 2");
}, 1000);

console.log("End");
// start end timeout2 timeout1

// section c 

// 6
console.log("program started")
console.log("step 1 completed")
console.log("step 2 completed")
console.log("program ended")

// 7
console.log("Process Started");

const startTime = Date.now();
while (Date.now() - startTime < 4000) {

}

console.log("Process Ended");
// 8
console.log("Order Placed");

setTimeout(() => {
    console.log("Food is being prepared");
}, 2000);

setTimeout(() => {
    console.log("Food is ready");
}, 5000);

console.log("You can continue browsing");

// 9
let count1 = 1
let timer = setInterval(()=>{
    console.log("countdown",count1);
    if(count1==8){
        clearInterval(timer)
    }
    count1++
},1000)

// 10
// normal synchranous function
console.log("program started")
console.log("step 1 completed")
console.log("step 2 completed")
console.log("program ended")
// setTimeout
console.log("Order Placed");

setTimeout(() => {
    console.log("Food is being prepared");
}, 2000);

setTimeout(() => {
    console.log("Food is ready");
}, 5000);

console.log("You can continue browsing");

// setInterval
let count12 = 1
let timer2 = setInterval(()=>{
    console.log("countdown",count12);
    if(count12==8){
        clearInterval(timer2)
    }
    count1++
},1000)

// section D
// 11
console.log("Checking result...");

setTimeout(() => {
    console.log("Result fetched successfully");

    setTimeout(() => {
        console.log("Marks: 85/100");
    }, 1000); 

}, 3000); 

console.log("Please wait while we fetch your result");  
