// What is a class in jacaScript
// 1
class Laptop {
    constructor(brand, ram) {
       this.brand = brand;
        this.ram = ram;
    }
    showSpecs() {
        console.log(`Brand: ${this.brand}, RAM: ${this.ram}GB`);
    }
}
const l1 = new Laptop("HP", 16);
l1.showSpecs();
// output :-Brand: HP, RAM: 16GB

// 2
class Temperature {
    constructor(celsius) {
        this.celsius = celsius;
    }
    toFahrenheit() {
        return (this.celsius * 9/5) + 32;
    }
}
const t = new Temperature(25);
console.log(t.toFahrenheit());
// output :- 77

// 3
// A class declaration  defines a blueprint for data and behaviour while creating an object (instantiation) allocates memory to build a specific independent copy from that blueprint

// 4
class MovieTicket{
    constructor(moviename,seatNumber,price){
        this.moviename = moviename;
        this.seatNumber = seatNumber;
        this.price = price;
    }
    printTicket(){
        console.log(`the movie name is ${this.moviename} , seat number is ${this.seatNumber} and the price is ${this.price}`)
    }
}
let m1 = new MovieTicket("DONSDAY",21,1500);
let m2 = new MovieTicket("tONSDAY",31,1700);
let m3 = new MovieTicket("sONSDAY",1,500);
m1.printTicket()
m2.printTicket()
m3.printTicket()

// 5
class WaterBottle {
    constructor(brand, capacityInLitres) {
        this.brand = brand;
        this.capacityInLitres = capacityInLitres;
    }

    isReusable() {
        return this.capacityInLitres > 1;
    }
}

let w1 = new WaterBottle("AquaFina", 2);
w1.isReusable(); // Output: true


// what is inheritance
// 1
class Appliance {
    constructor(name) {
        this.name = name;
    }
    turnOn() {
        console.log(`${this.name} is now ON`);
    }
}
class Fan extends Appliance {
    rotate() {
        console.log(`${this.name} is rotating`);
    }
}
const f = new Fan("Atom berg");
(f.turnOn());
(f.rotate());

// 2 
class Instrument {
    constructor(type) {
        this.type = type;
    }
}
class Guitar extends Instrument {
    constructor(type) {
        super(type)
    }
    play() {
        console.log(`Playing the ${this.type}`);
    }
}
const g = new Guitar("Acoustic");
g.play();
console.log(g.type);

// 3
// the concept of inheritance is to inherit the properties of parent method , and the extend keyword helps to inheritance 


// 4
class furniture{
    materialInfo(){
        console.log("made of wood")
    }
}
class chair extends furniture{
    hasArmrest(){
        console.log("the hair is more comfortable")
    }
}
let chair1 = new chair({chair})
chair1.materialInfo()
chair1.hasArmrest() 

// 5
class Account {
  constructor(userName, email) {
    this.username = userName;
    this.email = email;
  }
}

class PremiumAccount extends Account {
  subscriptionPlan() {
    console.log(
      `Subscription plan activated on username ${this.username} and email ${this.email}`
    );
  }
}

let a1 = new PremiumAccount("Abatlas", "Abatalas@143gmail.com");
console.log(a1);
a1.subscriptionPlan();


// section 3 what is super() in javascript
// 1
class Device {
    constructor(brand) {
        this.brand = brand;
    }
}
class Smartphone extends Device {
    constructor(brand, os) {
        super(brand)
        this.os = os
    }
    info() {
        console.log(`${this.brand} runs on ${this.os}`);
    }
}
const s = new Smartphone("OnePlus", "Android");
s.info();

// 2
class Food {
    constructor(name) {
        this.name = name;
    }
}
class Pizza extends Food {
    constructor(name, size) {
        super(name);
        this.size = size;
    }
    order() {
        console.log(`Ordered ${this.size} ${this.name}`);
    }
}
const p = new Pizza("Margherita", "Large");
p.order();

// 3
// super() must be called before using this inside a child class constructor beacause wioth super u can acess the property used in the parent class too.b if no super is used there is compilation error

// 4
class course{
    constructor(title,duration){
        this.title = title
        this.duration = duration
    }
}
class OnlineCourse extends course{
    constructor(title,duration,platform){
        super(title,duration)
        this.platform = platform
    }
    showCourseInfo(){
        console.log(`the course name is ${this.title}, duration is ${this.duration} hours , platform is ${this.platform}`)
    }
}
let c1 = new OnlineCourse("time management",12,"online")
c1.showCourseInfo()

// 5
class VehiclePart{
    constructor(partName,cost){
        this.partName = partName
        this.cost = cost
    }
}
class engine extends VehiclePart{
    constructor(partName,cost,horsePower){
        super(partName,cost)
        this.horsePower = horsePower
    }
    vehicleinfo(){
        console.log(`the part name of the vahicle is ${this.partName} it cost around ${this.cost}$ and have ${this.horsePower} hp`)
    }
}

let v1 = new engine("engine",25,65)
v1.vehicleinfo()

// section 4
// 1
class MediaPlayer {
    play() {
        console.log("Playing media...");
    }
}
class VideoPlayer extends MediaPlayer {
    play(){
        console.log("Playing video with subtitles");
    }
}
const v = new VideoPlayer();
v.play();

// 2
class NotificationService {
    send() {
        console.log("Sending notification");
    }
}
class PushNotification extends NotificationService {
    send(){
        super.send;
        console.log("Push notification delivered");
    }
}
const n = new PushNotification();
n.send();

// 3
// method overriding means to overirde a method which is used at the parent function and then again used in the child function
// A child can invoke by using super keyword
// overriding is usefull because it lets change the method according to the child method

// 4
class transport{
    move(){
        console.log("the mode of transport is")
    }
}
class train extends transport{
    move(){
        super.move;
        console.log("the mode of transport is by train")
    }
}
class airplane  extends transport{
    move(){
        super.move;
        console.log("the mode of transport is by airplane")
    }
}
let t1 = new train()
t1.move()
let t2 = new airplane
t2.move()


// 5
class Report{
    generate(){
        console.log("generating a ...................")
    }
}
class PDFReport extends Report{
    generate(){
        super.generate();
        console.log("generated a pdfReport")
    }
}
class ExcelReport extends Report{
    generate(){
        super.generate();
        console.log("generating a Excel Report")
    }
}
let g1 = new PDFReport()
g1.generate()
let g2 = new ExcelReport()
g2.generate()


// 5 Types of inheritance in js
// 1
class X {
    showX() { console.log("X"); }
}
class Y extends X {
    showY() { console.log("Y"); }
}
class Z extends X {
    showZ() { console.log("Z"); }
}
const obj = new Z();
obj.showX();

// 2
class Machine {
    power() { console.log("Power ON"); }
}
class Computer extends Machine {
    boot() { console.log("Booting OS"); }
}
class Laptop1 extends Computer {
    fold() { console.log("Laptop folded"); }
}
const l = new Laptop1();
l.power();
l.boot();
l.fold();

// output
// Power ON
// Booting os
// Laptop folded

// 3
// The inheritance types which are supported are single,multilevel,heirarchical,Multiple

// 4
class Gadget{
    diy(){console.log("Diy gadgets are the best")}
}
class phone extends Gadget{
    keypad(){console.log("Keypad phones are the best ones")}
}
class Smartphone1 extends phone{
    galaxy_s25() {console.log("galaxy_s25 is the best smart phone")}
}
let e1 = new Gadget()
let e2 = new phone()
let e3 = new Smartphone1()
e1.diy()
e2.keypad()
e3.galaxy_s25()

// 5
class Document{
    open(){console.log("the document is opening")}
}
class PDF extends Document{
    read(){console.log("the best format for reading a document is pdf")}
}
class word extends Document{
    write(){console.log("the best format in which you can write or edit is word")}
}

let d1 = new Document()
let d2 = new PDF()
let d3 = new word()

d1.open()
d2.read()
d2.open()
d3.write()


// section 6
// 1
class Camera {
    constructor(megapixels) {
        this.megaPixels = megapixels;
    }
}
const c11 = new Camera(48);
console.log(c11);

// 2
class Pen {
    constructor(color) {
        this.color = color;
    }
}
const p1 = new Pen("Blue");
const p2 = [p1];
p2.color = "Black";
console.log(p1);
console.log(p2);

// 3
// The difference between a class and an object in terms of memory allocation is higher of an object than a class, in terms of creation object can be created using 3 ways and yes multiple object s of the same class have diffeent property values .
// 4
class watch{
    constructor(brand,type){
        this.brand = brand;
        this.type = type
    }

}
let wa1 = new watch("Rolex","Analog")
let wa2 = new watch("timex","Analog")
let wa3 = new watch("g-shock","Analog") 
console.log(wa1)
console.log(wa2)
console.log(wa3)

// 5
class Scoreboard {
  constructor(score = 0) {
    this.score = score; 
  }

  addpoints(add) {
    this.score += add; 
    console.log("Total score after addition:", this.score);
  }

  getScore() {
    console.log("Current score:", this.score);
  }
}

let score1 = new Scoreboard(0);
let score2 = new Scoreboard(10);

score1.addpoints(5); 
score2.getScore(); 
