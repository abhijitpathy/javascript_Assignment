// section 1
// 1
let a = [10,20,30]
let b = [...a,40]
console.log(b)

// 2
let frontend = ["Html","css"]
let backend = ["Node","MongoDB"]
let fullStack = [...frontend,...backend]
console.log(fullStack)

// 3
let scores = [45,67,89,32,90]
let nwarra = [0,...scores]
console.log(nwarra)

// section 2
// 1
let student = {name:"Arjun",age:21}
let student1 = {...student}
console.log(student1)

// 2
let personal = {name:"Abi",city:"dwarka"}
let academic ={branch:"cse",year:3}
let info = {...personal,...academic}
console.log(info)

// 3
let user = {name:"Jenil",age:20,city:"surat"}
let nw1data = {...user,age:21,college:"codinggita"}
console.log(nw1data)

// section 3
// 1
function multiply(a,b,c){
    return a*b*c
}
let num = [2,4,5]
console.log(multiply(2,4,5))

// 2
let also= [78,92,65,88,95]
console.log(Math.max(...also))

// 3
function introduce(iname, age, city) {
  return `my name is ${iname} , i live in ${city} and i am ${age} years old`;
}

let intro = ["Abi", 21, "Aqualand"];
console.log(introduce(...intro));


//  Rest in function parameters
// 1
function sumAll(...nums) {
  let sum = 0;
  for (let n of nums) sum += n;
  return sum;
}

console.log(sumAll(10, 20, 30, 40));  // 100

// 2
function showDetails(firstName,...otherInfo){
    console.log(firstName)
    console.log(otherInfo)
}
showDetails("Abi","raut")

// 3
function calculateAverage(...marks) {
  if (marks.length === 0) return 0;

  const total = marks.reduce((sum, mark) => sum + mark, 0);
  return total / marks.length;
}

// Examples:
console.log(calculateAverage());             
console.log(calculateAverage(85));             
console.log(calculateAverage(80, 90, 100));


//  Rest in Array destructuring

// 1 
let subject =["html","css","Javascript","React"]
let [t,...subject3] = subject 
console.log(t,subject3)

// 2
let colors = ["Red","Green","Blue","Yellow","Purple"]
let [q,w,...color] =  colors
console.log(colors)

// 3
let student4 = ["Arjun","Mahir","Krishna","Jenil","Aryan","Dev"]
let [monitor,vicemonitor,...students] = student4
console.log(monitor,vicemonitor,students)


// Rest in object destructuring
// 1
let student5 = {
  name:"Abhi",
  age:19,
  branch:"CSE"
}
let {name2,...details} = student5
console.log(name2,details)

// 2
let product = {id:101,title:"laptop",price:67000,brand:"Lenevo",rating:4.0}
let {title:d,price:p,...productx}= product
console.log(d,p,productx)

// 3
let user4 = {name:"Krishna",age:19,city:"Ahemdabad",skills:["Html","css","js"],college:"codingGita"}
let {name:name3,skills:JobSkills,...profile} = user4
console.log(name3,JobSkills,profile)