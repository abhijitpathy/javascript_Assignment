//  Reference Data type & value Data type
// 1 
let score = 85
let newScore = 85
newScore = 95
console.log(score)
console.log(newScore)
// 2
let studnts ={
    name:"chetan",
    age:23
}
let temp = studnts
temp.name = "alok"
console.log(temp)
console.log(studnts)
// 3
let marks = [70,80,90]
let copymarks = marks
copymarks.push(95)
console.log(marks)
console.log(copymarks)
// 4
let city = "pune"
let newCity = "pune"
newCity = "mumbai"
console.log(city)
console.log(newCity)
// 5
// 40,60

// 6
// priya

// 7 value data type are those where values are being copied these are mainly primitive data type whereas reference datatypes are most non primitive and copy each others reference 

// 2 call by value & call by refrence 

// 1
function updateNumber(a){
    return a
}
let hlo = updateNumber(100)
console.log(hlo)
// 2
function updateStudent(a){
    a = 95
    return a 
}
console.log(updateStudent(90))

// 3
function update(arr) {
    arr = ["Delhi"];
}
var person = [ "Jaipur" ];
update(person);
console.log(person);
// 4
function change(x){
    x = 200;
}
var num = 50
change(num);
console.log(num);
//5
// 50

//6
// jaipur

// 7
// javascript has only call by value beacuse even in call by sharing which is call by reference it doest copy the excatly(deep copy)

//  section 3
// 1
var person = {
    name :"meera"
}
person.name = "Ananaya"
// 2
colors = ["red",'BLue']
colors.push("green")
console.log(colors)
// 3
var student = {
    name : "Abhi",
    marks : 89
}
Object.freeze(student)
console.log(student)
// 4

