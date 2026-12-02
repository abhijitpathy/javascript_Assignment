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
let numbers = [10, 20, 30];

Object.freeze(numbers);

numbers.push(40);
numbers[0] = 100;

console.log(numbers);
// 5
// Hello

// 6
// book = {title :"js"}


//7  mutable data means the data can be changed where as immutable means the data cant be changed

// sec 4 useful object built in method
// 1.
var student = {
    name: "Rohan",
    age: 20,
    city: "Ahmedabad"
};

console.log(Object.keys(student));


// 2.
var student = {
    name: "Priya",
    age: 21,
    marks: 90
};

console.log(Object.values(student));


// 3.
var student = {
    name: "Amit",
    age: 22,
    city: "Surat"
};

for (var entry of Object.entries(student)) {
    console.log(entry);
}


// 4.
var obj1 = { name: "Rohan", age: 20 };
var obj2 = { city: "Ahmedabad", marks: 90 };

var result = Object.assign({}, obj1, obj2);

console.log(result);


// 5.
var car = {
    brand: "Tata",
    model: "Nexon",
    info: function() {
        console.log(this.brand + " " + this.model);
    }
};

car.info();

// Output: Tata Nexon


// 6.
var user = { name: "Rohan", age: 22 };

console.log("name" in user);
console.log("city" in user);

// Output:
// true
// false


// 7.
// this keyword refers to the current object.

var student = {
    name: "Rohan",
    age: 20,
    info: function() {
        console.log(this.name);
    }
};

student.info();

// Output: Rohan


// SECTION 5: COPYING OBJECTS & ARRAYS


// 1.
var s1 = { name: "Rohan", marks: 80 };

var s2 = Object.assign({}, s1);

s2.marks = 95;

console.log(s1);
console.log(s2);


// 2.
var student = { name: "Rohan", age: 20 };

var copy = { ...student };

copy.name = "Amit";

console.log(student);
console.log(copy);


// 3.
var arr1 = [10, 20, 30];

var arr2 = arr1.slice();

arr2.push(40);

console.log(arr1);
console.log(arr2);


// 4.
var arr1 = [10, 20, 30];

var arr2 = [...arr1];

arr2[0] = 100;

console.log(arr1);
console.log(arr2);


// 5.
var obj1 = { x: 10 };

var obj2 = Object.assign({}, obj1);

obj2.x = 20;

console.log(obj1.x);
console.log(obj2.x);

// Output:
// 10
// 20


// 6.
var a = [1, 2, 3];

var b = [...a];

b.push(4);

console.log(a);
console.log(b);

// Output:
// [1, 2, 3]
// [1, 2, 3, 4]


// 7.
// Assignment creates a reference, while Object.assign() and spread create shallow copies.


// SECTION 6: JSON


// 1.
var student = {
    name: "Rohan",
    age: 20,
    city: "Ahmedabad"
};

var str = JSON.stringify(student);

console.log(str);


// 2.
var str = '{"name":"Rohan","age":20,"city":"Ahmedabad"}';

var obj = JSON.parse(str);

console.log(obj.name);


// 3.
var student = {
    name: "Priya",
    age: 21
};

var str = JSON.stringify(student);

var copy = JSON.parse(str);

copy.name = "Sneha";

console.log(student);
console.log(copy);


// 4.
var jsonStr = '{"name":"Rohan","marks":90}';

var obj = JSON.parse(jsonStr);

console.log(obj.marks);


// 5.
var student = { name: "Sneha", marks: 91 };

var str = JSON.stringify(student);

console.log(str);

// Output:
// {"name":"Sneha","marks":91}


// 6.
var jsonStr = '{"name":"Ravi","age":23}';

var obj = JSON.parse(jsonStr);

console.log(obj.name);

// Output:
// Ravi


// 7.
// JavaScript objects can contain functions, but JSON supports only data.
// Functions cannot be stored in JSON because JSON is a data-interchange format.


// SECTION 7: SHALLOW COPY VS DEEP COPY


// 1.
var original = {
    name: "Rohan",
    address: {
        city: "Ahmedabad"
    }
};

var copy = Object.assign({}, original);

copy.address.city = "Surat";

console.log(original);


// 2.
var original = {
    name: "Rohan",
    address: {
        city: "Ahmedabad"
    }
};

var copy = JSON.parse(JSON.stringify(original));

copy.address.city = "Surat";

console.log(original);


// 3.
var original = {
    name: "Rohan",
    numbers: [10, 20, 30]
};

var copy = Object.assign({}, original);

copy.numbers.push(40);

console.log(original);


// 4.
var original = {
    name: "Rohan",
    address: {
        city: "Ahmedabad"
    }
};

var shallow = Object.assign({}, original);

var deep = JSON.parse(JSON.stringify(original));

shallow.address.city = "Surat";
deep.address.city = "Rajkot";

console.log(original);
console.log(shallow);
console.log(deep);


// 5.
var original = { name: "Priya", address: { city: "Surat" } };

var shallow = Object.assign({}, original);

shallow.address.city = "Ahmedabad";

console.log(original.address.city);

// Output:
// Ahmedabad


// 6.
var original = { name: "Priya", address: { city: "Surat" } };

var deep = JSON.parse(JSON.stringify(original));

deep.address.city = "Rajkot";

console.log(original.address.city);

// Output:
// Surat


// 7.
// Shallow copy copies only the first level.
// Deep copy copies nested objects also.
// Deep copy is preferred when independent copies of nested data are needed.


// SECTION 8: NESTED OBJECTS, ARRAYS OF OBJECTS & COMPLEX STRUCTURES


// 1.
var student = {
    name: "Rohan",
    address: {
        city: "Ahmedabad",
        pincode: 380001
    }
};

console.log(student.address.city);


// 2.
var students = [
    { name: "Rohan", marks: 85 },
    { name: "Priya", marks: 90 },
    { name: "Amit", marks: 80 }
];

console.log(students[1].name);


// 3.
var students = [
    { name: "Rohan", marks: 85 },
    { name: "Priya", marks: 90 },
    { name: "Amit", marks: 80 }
];

students.push({ name: "Sneha", marks: 95 });

students[0].marks = 98;

console.log(students);


// 4.
var batch = {
    batchName: "BCA",
    students: [
        { name: "Rohan", marks: 85 },
        { name: "Priya", marks: 90 }
    ]
};

console.log(batch.students[0].name);


// 5.
var student = {
    name: "Rohan",
    address: { city: "Pune", pincode: 411001 }
};

console.log(student.address.city);

student.address.city = "Mumbai";

console.log(student.address.city);

// Output:
// Pune
// Mumbai


// 6.
var students = [
    { name: "Meera", marks: 88 },
    { name: "Kabir", marks: 76 }
];

students.push({ name: "Ananya", marks: 92 });

console.log(students[2].name);

// Output:
// Ananya


// 7.
// A nested object is an object inside another object.
// An array of objects stores multiple related records.
// Example: A student management system stores student names and marks.
