// section 1
// 1
// Hello students!

// 2
let welcome = ()=>{
    console.log("welcome to javascript");
};
welcome()
// 3
// An Arrow function is a shorter and simpler way to write a function in javascript
// in normal function :
// function greeat(){
//     console.log("hlo")
// }
// greeat()
// whereas in arrowFunction :-
// let greeet = ()=>console.log("hlo")
// console.log(greeet)

// 4
let sayHello = () =>console.log("Hello students!")

// 5
let introduce = () => console.log("I am learning arrow function");
introduce()

// 2 section 2
// 1
// 40
// 2
// 20
// 3
let hello = () => {
    return `hello guyszz`
}
console.log(hello())
// here const or let is used to define the variable parameters are in () and => is the symbol of arrow function and {} is where you write the code of the function 
// 4
let subtract = (a,b)=> a-b;
console.log(subtract(10,20))

// 5
let add = (a,b,c) => a+b+c;
console.log(add(10,20,30))

// section 3
// 1
// 36
// 2
// hello Rahul 
// 3
// paraenthese around parameters are optional in arrow function as when there is only one parameter it didnt need parenthese ortherwise it do need parenthese when there is more than one parameters
// 4
let hi = hello => console.log("learning javascript is fun")
hi()
// 5
// 1 no parameter
let dir = m => console.log("turn right after 340meters")
dir()
// 2
let num = (n) => n**3
num(3)
// 3
let product = (m,x) => m*x
product(3,4)

// section 4
// 1
// 42
// 2
const divide = (a,b) =>{
    return a/b;
};
console.log(divide(20,5))

// 3
// the purpose of the return keyword in the arrow function is to call back the function where it has been called and if we forget return inside curly  braces it will gice undefined
// 4
let square = b => b**2
console.log(square(4))
// 5
let result = (marks) => {
    if (marks >=40){
        return "pass"
    }else{
        return "fail"
    }
}
console.log(result(41))

// section 5
// 1
// 24
// 2
// 25
// 3


// 4
// To return an object using implicit return, you must wrap the object inside parentheses () . Without parentheses, JavaScript treats {} as the function body rather than an object to return

// 5
let average = (a,b) => (a+b)/2
console.log(average(10,20))
