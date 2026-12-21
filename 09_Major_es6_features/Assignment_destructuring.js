// section 1 Array Destrucutring
// 1
// Array destructuring bascically means to acessing a value inside the array and reassigning thme into a new variable.
// to unpack values from an array into distinct variables in a single, readable line of code, rather than accessing each element manually by its index.

// 2

// Riya
// 25
// Developer

//3
let colors = ["Red", "Green", "Blue"];

let [first, second, third] = colors;

console.log(first, second, third);

// 4
let proINFO = ["MILTON",40,3] 
let [productName,price,quantity] = proINFO

console.log(productName,price,quantity)

// 5
let languages = ["javascript","html","css","python","c++"]
let [one,two,three,...four] = languages
console.log(one,two,three,four)

// 6
let employee = ["Karan","It",25000,"Ahemdabad"];
let [name,department,salary,city] = employee
console.log(name,department,salary,city)

// 7
let book =["Harry potter","jk rowling",120,2007]
let [title,author,price3,publicationYear] = book
console.log(`I love ${title} books which is written by ${author} in the year ${publicationYear} and costs  ${price3} $  only `)

// section 2
// 1
// we can skip values by not assigning them another variable while destructuring
// ex:-
let student = ["darsh","darshit","dev","devdutt"]
let [,s2,,s3] = student
console.log(s2,s3)

// 2
// output 10 30 50

// 3
let fruits = ["Apple", "Mango", "Orange"];

let [first1, ,third1] = fruits;

console.log(first1);
console.log(third1);

// 4
let subjects = ["Maths", "Science", "English", "Computer", "Physics"];
let [e1,,,e2,] = subjects
console.log(e1,e2)

// 5
let info = ["krish",19,"Male","patna","student"]
let [name2,,,city2,profession] = info
console.log(name2,city2,profession)

// 6
let details = ["laptop",4500,"Dell","Electronics"];
let [pname,,pbrand,category] = details
console.log(pname,pbrand,category)


// 7
let week = ["monday","tuesday","wednesday","thursday","friday","saturday","sunday"]
let [first2,,third2,,fifth,,seventh] = week
console.log(first2,third2,fifth,seventh)


//  section 3  Default values in Array destructuring
// 1 Default values are those values which are already been decalred  and will be printed if we dont assign them new variables
// they are used when we dont need to reassign them but need to store a value in them.

//2
// output Amit , IT

// 3
// output Mobile , 15000
// 4
let nAMe = ["Abi"]
let [name5,age= 19,city5="aqualand"] = nAMe
console.log(name5,age,city5)

// 5
let laptop = ["HP", 55000];
let [brand,price4,Ram = 8,storage = 500]  = laptop
console.log(brand,price4,Ram,storage)

// 6
let data = ["JavaScript", undefined, null];

let [language, version = "ES6", category3 = "Programming"] = data;

// javascript , ES6, null
console.log(language);
console.log(version);
console.log(category3);

// 7
let reuslt= ["Aqua",98]
let [name3,marks2,grade="not assigned"] = reuslt
console.log(name3,marks2,grade)

//4 Swap Variables Using Destructuring
// 1
// variable swapping means to exchange the values given to the variables , we swap the values by using a array
// ex;-
let s1 = "Ayush";
let s4 ="Akshay";
let students = [s1,s4];
[s4,s1] =students;
console.log(s1,s4)

// 2
// output 100,50

// 3
let a = 15;
let b = 25;

[a, b] = [b, a];

console.log(a, b);

// 4
let firstName = "Abhi";
let lastName = "parth";

[firstName, lastName] = [lastName, firstName];

console.log(firstName, lastName);

// 5
let e = 10;
let r = 20;
let c = 30;
[e,r,c] = [c,r,e]
console.log(r,c,e)

// 6
let x = 5;
let y = 10;
let z = 15;
[x,y,z] = [z,y,x]
console.log(x,y,z)

// 7
let p1 = 10;
let p2 = 15;
let p3 = 8;

[p1, p2, p3] = [p3, p1, p2];

console.log(p1, p2, p3);

// section 5
// 1
// A rest operator in array destructuring is a operator which get all the lest value and assign them into one variable during array destructuring
// we use ... which is the syntax of the rest operator

// 2
// output 5
// 10
// 15,20,25


// 3
let subjects3 = ["Maths", "English", "Science", "Computer"];

let [first3,...remaining] = subjects3;

console.log(first);
console.log(remaining);
// 4
let city4 = ["ahemdabad","kalol","vadodra","rajkot","junagad","dwarka"]
let [f,s,...left] = city4
console.log(f,s,left)

// 5
let marks = [85, 90, 78, 92, 88, 95];
let [m1,...ml] = marks
console.log(m1,ml)

// 6
let nm1 = ["abi","abhilash","abhijeet","abhijit","abhit","abhay"]
let [r1,r2,r3,...rl] = nm1
console.log(r1,r2,r3,rl)

// 7
let products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];

let [mainProduct,secondaryProduct,...otherProducts] = products
console.log(mainProduct,secondaryProduct,otherProducts)

// 6 object Destructuring 
// 1 Object Destrucutring in js means that taking the values of the key and reassigning them into another keys and its differen from array beacuse it doest depend upon order
// 2
// output toyota,fortuner,2024

// 3
// output Rohan , 35000, sales

// 4
let mobile = {
    brand:"red magic",
    model:"12 pro",
    price:200000,
    color:"red"
}
let {brand1,model,price5,color} = mobile
console.log(brand1,model,price5,color)
// 5
let person = {
    name6: "Neha",
    age: 22,
    city6: "Vadodara",
    profession: "Designer",
    country: "India"
};

let {name6,city6} = person;
console.log(name6,city6)

// 6
let course = {
    courseName: "Full Stack Development",
    duration: "6 Months",
    fees: 30000,
    mode: "Online"
};
let {courseName,fees,mode} = course
console.log(courseName,fees,mode)

// 7
let movie ={
    mname:"Doomsday",
    director:"Russo brother",
    rating:9.8,
    releaseYear :2026,
}
let {mname,director,rating,releaseYear} = movie
console.log(mname,director,rating,releaseYear)

// section 7
// 1 variable renaming (or aliasing) in object destructuring lets you extract a property from an object and assign it to a new variable with a different name, using the syntax

// 2
// dhruv 
// 24

// 3
let product = {
    name: "Keyboard",
    price: 1200
};

let { name: prcdtName, price: price6 } = product;
console.log(prcdtName);
console.log(price6);

// 4
let customer = {
    name: "Priya",
    city: "Rajkot",
    age: 25
};

let { name: customerName, city: customerCity } = customer;
console.log(customerCity, customerName);

// 5
let teacher = {
    name: "abi",
    subject: "Geography",
    experience: 10
};

let { name: teacherName, subject: subjectName, experience: yearsOfExperience } = teacher;
console.log(teacherName, subjectName, yearsOfExperience);

// 6
let laptop5 = {
    brand: "Lenovo",
    price: 65000,
    processor: "Intel i7",
    ram: "16GB"
};

let { brand: laptopBrand, price: laptopPrice, processor: cpu, ram: memory } = laptop5;
console.log(laptopBrand, laptopPrice, cpu, memory);

// 7
let student4 = {
    name: "Aarav",
    age: 20
};

let teacher4 = {
    name: "Neha",
    subject: "JavaScript"
};

let { name: studentName } = student4;
let { name: teacherName4 } = teacher4;

console.log(studentName);
console.log(teacherName4);
// 
// section 8
// 1 default value destructuring means those variables which hav etheir own default value 
// 2 output
// kunal
// salary

// 3
let user = {
    username: "admin"
};

let { username, role = "User" } = user;

console.log(username);
console.log(role);

// 4
let student2 = {
    name :"Abi",
    branch:"cse"
}
let {name8,branch,semester = 2} = student2
console.log(name8,branch,semester)

// 5
let order = {
    product: "Headphones",
    quantity: 2
};

let {product5,quantity5,deliveryStatus="online"} = order
console.log(product5,quantity5,deliveryStatus)

// 6
// output =>
// Aarav
// null
// India
// the difference between missing property is that it gives undefined and property containing null is intentionally given null 

// 7
let event = {
    eventName:"Abhi",
    location:"atlanta"
}
let {name7,location,date="Not announced",organizer="College committee"} = event
console.log(name7,location,date,organizer)

// secition 9 
// 1
// nested object destructuring means to destructure a nested object, we use to reassign value into new variables

// 2
// surat
// Gujrat

// 3
let company = {
    name: "Tech Solutions",
    location: {
        city7: "Pune",
        country: "India"
    }
};

let { location:{ city7} } = company;

console.log(city7);

// 4
let employee5 = {
    name: "Ravi",
    address: {
        street: "MG Road",
        city8: "Ahmedabad"
    }
};
let {name112,address:{street,city8}} = employee5
console.log(name112,street,city8)

// 5
let school = {
    schoolName :"kv",
    principal3:{
        name9:"Rk.rathod",
        experience:7
    }
}
let {schoolName,principal3:{name9,experience}} = school
console.log(schoolName,name9,experience)

// 6
let product9 = {
    name: "Smart TV",
    specifications: {
        screen4: "55 inches",
        resolution: "4K",
        connectivity: {
            wifi: true,
            bluetooth: true
        }
    }
};
let {specifications:{screen4,resolution,connectivity:{wifi,bluetooth}}} = product9
console.log(screen4,resolution,wifi,bluetooth)

// 7
const college = {
  collegeName: "Swaminarayan University",
  department: {
    departmentName: "Computer Science and Engineering",
    hod: "Dr. Patel"
  },
  contact: {
    email: "info@college.edu",
    phone: "+91-9876543210"
  }
};
const {
  collegeName,
  department: { departmentName, hod },
  contact: { email, phone }
} = college;

console.log(collegeName, departmentName, hod, email, phone);

// section 10
// 1  
// Destructuring in function parameters is an ES6 feature that lets you unpack properties from an object (or elements from an array) directly inside a function's parameter list, instead of receiving the whole object and accessing its properties one by one inside the function body.

// Why it is useful when passing objects to functions
// Cleaner, shorter code: You can use property names directly as variables instead of repeatedly writing obj.property.

// 2
// ishita lives in mumbai

// 3
function showProduct({ name, price }) {
    console.log(name);
    console.log(price);
}

showProduct({name:"Laptop",price :50000});

// 4
function showEmployee({name,department,salary}){
    console.log(name)
    console.log(department)
    console.log(salary)
}
showEmployee({name:"Abi",department:"IT",salary:98000})

// 5
function displayBook(title,author,price){
    console.log(title)
    console.log(author)
    console.log(price)
}
displayBook({title:"harry puttar",author:"JK ROWLET",price:1200})

// 6
function calculateBill({ price, quantity, discount }) {
    let total = price * quantity;
    let finalBill = total - discount;
    console.log(`Final Bill Amount: ${finalBill}`);
    return finalBill;
}

calculateBill({
    price: 500,
    quantity: 3,
    discount: 200
});

// 7
function displayStudent({ name, branch, address, address: { city, state } }) {
  console.log(name);
  console.log(branch);
  console.log(address);
  console.log(city);
  console.log(state);
}

displayStudent({
  name: "Abi",
  branch: "CSE",
  address: { city: "Oakland", state: "north carolina" }
});
