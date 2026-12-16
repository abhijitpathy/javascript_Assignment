// section 1
// 1 
// The use of ${} in template litreals is to give acess to the variable declared inside it under the backticks(``)

const { jsx } = require("react/jsx-runtime");

// ex:-
let a = 10,b = 20;
console.log(`sum: ${a+b}`);

// 2
// output:- My name is Rahul and i live in Ahemdabad

// 3
// the correct format is :-
let product = "Laptop";
let price = 45000;
let message = `The ${product} cost Rs. ${price}`
console.log(message)

// 4
let studentName = "priya"
let collegeName = "ABC"
let semester = 2
console.log(`MY name is ${studentName}.I study at ${collegeName} college in semseter ${semester}`)

// 5
let movieName = "harry potter"
let actor = "Emma watson"
let releaseYear = 2001
console.log(`the movie ${movieName} was realsead on the year ${releaseYear} and the lead actress was ${actor}`)

// 6
// the difference between the two statement is in the first one tmplate litreal is used and the name can be defined as a value but in the second one in this the name cant be defined and it will print the same thing inside the backstics again and again 

// 7
let itemName = "notebook"
let quantity = 3
let price1 = 50
console.log(`you purchased ${quantity} ${itemName} at RS ${price1} each.Toatal amount :Rs 150`)

// 2 section 2 Insert expressions
// 1 
// an expression is bascically a problem statement which can be solved inside the ${} and  we can use an expression inside ${} like this :
let q = 12;
let w = 13
console.log(`c = q + w`)
// 2
// output 
// 20,3,0

// 3
// 28
// 40

// 4
let lenght = 12;
let width = 8
console.log(`the area of the rectangle is ${lenght*width} & peimeter is ${2*(lenght+width)}`)

// 5
let principal = 10000;
let rate = 1.5
let time= 36000
console.log(`The simple intrest is ${(principal*rate*time)/time}`)

// 6
let num1 = 20
let num2 = 10;
console.log(`Average :${(num1+num2)/2}`)

// 7
let totalMarks = 100
let totalSubject = 1
let marks = 85
console.log(`you scored an average of ${(marks/totalMarks)*totalSubject} marks`)

//  section 3 Multiline strings
// 1 Multiline strings are bascically strings written in many lines,template litreals make it easier beacuse it bascially let you write multiline strings which can also go in different lines
// ex:-
// `hello 
// MY name is
//  Abhijit`

// 2
// output
// JavaScript
// Python
// Java

// 3
let details = `Name: Abhi
Age:20
course:B.tech`;
console.log(details)
// 4
let info = `Employee Detail
NAme:Karan
Department:Devlopement
Salary:30000`
console.log(info)
// 5
let menu = `Resturant Menu
Chicken masala : 120
mutton kabab : 220
butter naan:40
tandoori roti : 20
`
console.log(menu)

// 6
let notice = `
IMPORTANT NOTICE
----------------
Examination starts from 15 January.
Students must carry their ID cards.
Report 30 minutes before the exam.
`
console.log(notice)

// 7
// Customer Details
const customerName = "Rohan Sharma";
const customerEmail = "rohan.sharma@example.com";
const customerAddress = "14 MG Road, Ahmedabad, Gujarat";

// Product Details
const productName = "Wireless Mechanical Keyboard";
const quantity1 = 2;
const unitPrice = 3500;

// Calculations
const totalAmount = quantity1 * unitPrice;

// Multiline Invoice String using Template Literals
const invoice = `
========================================
                INVOICE
========================================
Customer Name : ${customerName}
Email         : ${customerEmail}
Address       : ${customerAddress}
----------------------------------------
Item          : ${productName}
Quantity      : ${quantity}
Unit Price    : ₹${unitPrice.toFixed(2)}
----------------------------------------
TOTAL AMOUNT  : ₹${totalAmount.toFixed(2)}
========================================
Thank you for your business!
`;

// Display the invoice
console.log(invoice);

// section 4 Html template

// 1 Template literals (introduced in ES6) are a modern JavaScript feature for creating strings using backticks (`) instead of single or double quotes. When developers write HTML inside JavaScript, they often call these "HTML templates" because they act like fill-in-the-blank blueprints for generating UI elements.


// 2
// Smartphone
// price: Rs. 25000

// 3
// Full stack Development 
// 6 MOnths

// 4. Book Card Template
let bookName = "Atomic Habits";
let author = "James Clear";
let bookPrice = 499;

let bookHtml = `
<div class="book-card">
    <h2>${bookName}</h2>
    <p>Author: <span>${author}</span></p>
    <p>Price: Rs. ${bookPrice}</p>
</div>
`;

console.log(bookHtml);


// 5. Restaurant Menu Item Template
let dishName = "Paneer Tikka Masala";
let category = "Main Course";
let dishPrice = 320;

let menuHtml = `
<div class="menu-item">
    <span>${category}</span>
    <h2>${dishName}</h2>
    <p>Price: Rs. ${dishPrice}</p>
</div>
`;

console.log(menuHtml);


// 6. Employee Profile Template
let employeeName = "Priya Sharma";
let designation = "Senior Frontend Engineer";
let department = "Product Engineering";
let experience = "5 years";

let employeeHtml = `
<div class="employee-profile">
    <h2>${employeeName}</h2>
    <p>Designation: <span>${designation}</span></p>
    <p>Department: <span>${department}</span></p>
    <p>Experience: <span>${experience}</span></p>
</div>
`;

console.log(employeeHtml);


// 7. Shopping Product Card Template
let productName1 = "Wireless Headphones";
let price2 = 4000;
let discount = 25;
let stockStatus = "In Stock";

let productHtml = `
<div class="product-card">
    <h2>${productName1}</h2>
    <p>Original Price: Rs. ${price2} (${discount}% OFF)</p>
    <p>Discounted Price: Rs. ${price2 - (price2 * discount) / 100}</p>
    <span>Status: ${stockStatus}</span>
</div>
`;
console.log(productHtml);

// section 5
// 1
// The purpose of terniary opertor inside ${} is that it makes the statement more readdiable simple rather than using a multiline if else statement
// ex :-
let age = 17;

console.log(`Entry: ${age >= 18 ? "Allowed" : "Not Allowed"}`);

// 2
// Not allowed

// 3
// hot

// 4 Balance Check
let balance = 750;

let balanceHtml = `
<div>
    <p>Account Status: ${balance >= 500 ? "Sufficient Balance" : "Low Balance"}</p>
</div>
`;

console.log(balanceHtml);


// 5. Exam Eligibility Check
let attendance = 80;

let attendanceHtml = `
<div>
    <p>Exam Status: ${attendance >= 75 ? "Eligible for Exam" : "Not Eligible"}</p>
</div>
`;

console.log(attendanceHtml);


// 6. Number Sign Check (Nested Ternary)
let number = -12;

let numberHtml = `
<div>
    <p>Number ${number} is ${number > 0 ? "Positive" : number < 0 ? "Negative" : "Zero"}</p>
</div>
`;

console.log(numberHtml);


// 7. Student Result Grade (Nested Ternary)
let studentName3 = "Rohan";
let marks3 = 82;

let resultHtml = `
<div>
    <h2>${studentName3}</h2>
    <p>Marks: ${marks3}</p>
    <p>Result: ${marks3 >= 90 ? "Excellent" : marks3 >= 75 ? "Very Good" : marks3 >= 50 ? "Pass" : "Fail"}</p>
</div>
`;

console.log(resultHtml);

// section 6
// 1
// we can acess object properties and array elements inside a template litreal by ussing .(dot operator to acess them )
// ex:-
let employee = {
    name: "Meera",
    department: "HR"
};

console.log(`Employee: ${employee.name}`);
console.log(`Department: ${employee.department}`);

// 2
// Meera
// HR

// 3
// red
// Green

// 4
let car ={
    brand :"bmw",
    model:x7,
    year: 2021
}
console.log(`brand:${car.brand}`)
console.log(`model:${car.model}`)
console.log(`year:${car.year}`)

// 5 Favourite Cities using join()
let cities = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur"];

let citiesMessage = `My favourite cities are ${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}.`;

console.log(citiesMessage);


// 6. Order Summary Object
let order = {
    customerName: "Rahul Verma",
    product: "Wireless Mouse",
    price: 800,
    quantity: 3
};

let orderSummary = `
Order Summary:
Customer Name: ${order.customerName}
Product: ${order.product}
Quantity: ${order.quantity}
Total Price: Rs. ${order.price * order.quantity}
`;

console.log(orderSummary);


// 7. Array of Student Objects (Second Student)
let students = [
    { name: "Kabir", branch: "Computer", marks: 91 },
    { name: "Ananya", branch: "IT", marks: 88 },
    { name: "Meera", branch: "Mechanical", marks: 84 }
];

let secondStudent = `
Student Name: ${students[1].name}
Branch: ${students[1].branch}
Marks: ${students[1].marks}
`;

console.log(secondStudent);

// section 7 common mistakes in Template LItreals

// 1
// backtics(``) are used for template litreal in javascript , we cant use single or double quotes for interpolation beacsue we cant use them in multi line strings and also we cant chnage the value inside them once declared 

// 2
// hello name
// hello rohit

// 3
//  here the error was using string instead of backstics
let price5 = 500;
console.log(`the price is ${price}`)

// 4
let courseName = js
console.log(`the course is ${courseName}`)

// 5
let name = "Sneha";
let age4 = 21;

let message4 = `My name is ${name}
I am ${age4} years old.`;

console.log(message4);

// 6
let aq = 40;
let bq = 60;

console.log(`Total: ${aq + bq}`);

// 7
let product3 = "Headphones";
let quantity3 = 2;
let pricePerItem = 1500;

let receipt = `Product: ${product3}
Quantity: ${quantity3}
Price per item: Rs. ${pricePerItem}
Total Amount: Rs. ${quantity * pricePerItem}`;

console.log(receipt);

