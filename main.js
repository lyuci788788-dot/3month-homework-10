//1-mashq

// class Person {
//   constructor(name,age) {

//     this.name = name
//     this.age = age
//   }
//   greet(){
//    return (`im ${this.name} and im ${this.age} years old`);
//   }
// } 
// let person = new Person("Lyuci", 29)

// console.log(person.greet())

//2-mashq
// class BankAccaunt {

//   constructor(balance) {
//     this.balance = balance
//   }

//    withdraw(amount) {
//     if (this.balance < amount) {
//       return "error"
//     } else {
//       this.balance -= amount
//       return this.balance
//     }
//   }
//   deposit(amount){
//     this.balance += amount
//     return this.balance

//   }
// }


// let limit = new BankAccaunt(11)
// console.log(limit.withdraw(100));

//3-mashq

// class Rectangle {
//   constructor(widht, heigth){
//     this.widht = widht
//     this.heigth = heigth
//   }
//   area(){
//     return this.widht * this.heigth
//   }
//   perimatr(){
//    return 2 * (this.widht * this.heigth)
//   }
// }
// let rest = new Rectangle(100,200)
// console.log(rest.area());
// console.log(rest.perimatr());

//4-mashq

// class Student {
//   constructor(name, id, ...grades) {
//     this.name = name
//     this.id = id
//     this.grades = grades
//   }
//   calculateAverage() {
//     if (this.grades.length === 0) {
//       return 0
//     }
//     let sum = this.grades.reduce((sum, grade) => sum + grade, 0) / this.grades.length
//     return Math.round(sum)
//   }


// }
// let info = new Student("Lyuci", 788, 4, 5, 5, 5, 4, 5, 5, 5, 4.5, 4)
// console.log(`Average:${info.calculateAverage()}
// Name: ${info.name}
// ID: ${info.id}`);

//5-mashq
// class Clock {
//   constructor() {
//     this.time = new Date().toLocaleTimeString()
//    this.clock = setInterval(() => {
//       this.time = new Date().toLocaleTimeString()
//       console.log(this.displayTime())
//     }, 1000);

//   }

//   displayTime() {
//     return this.time

//   }

// }
// let clock = new Clock()
// console.log(clock.displayTime())

//6-mashq
// class Employe {
//   constructor(name, position, salary) {
//     this.name = name
//     this.position = position
//     this.salary = salary
//   }
//   giveRaise(percentage) {
//     let newSalary = this.salary + this.salary * (percentage / 100)
//     return newSalary
//   }
// }
// let info = new Employe("Kris", "teacher", 1000)
// console.log(info.giveRaise(15));

//7-mashq

// class Order {
//   constructor() {
//     this.items = []
//   }

//   addItem(item, quantity = 1) {
//     const existing = this.items.find(entry => entry.item.name === item.name)
//     if (!Number.isInteger(quantity) || quantity <= 0) {
//       throw new Error("error")
//     } if (existing) {
//       existing.quantity += quantity
//     } else {
//       this.items.push({ item, quantity })
//     }
//   }
//   removeItem(item) {
//     const itemName = typeof item === "string" ? item : item.name
//     this.items = this.items.filter(entry => entry.item.name !== itemName)
//   }


//   calculateTotal() {
//     return this.items.reduce((total, entry) => {
//       return total + entry.item.price * entry.quantity
//     }, 0);
//   }

// }


// let order = new Order()

// let coffee = { name: "coffee", price: 5 }
// let cake = { name: "cake", price: 10 }
// order.addItem(coffee, 2)
// order.addItem(cake, 1)
// console.log(order.items);
// console.log(order.calculateTotal());

//8-mashq
// class Calculator{
//   constructor(item1, item2){
// this.item1 = item1
// this.item2 = item2
// this.items = [item1,item2]
//   }
//   add(){
//    return this.item1 + this.item2
//   }
// subtract(){
//   return this.item1 - this.item2
// }
// quantity(){
// return this.items.length
// }
// divide(){
//   return this.item1 / this.item2
// }
// multiple(){
//   return this.item1 * this.item2
// }
// }
// let num = new Calculator(5,5)
// console.log(num.multiple());

//9-mashq
// class Stack {
//   constructor(item) {
//     this.item = item
//   }
//   push(item) {
//     this.item.push(item)
//     return this.item
//   }

//   pop() {
//     return [this.item.pop()]
//   }

//   isEmpty(){
//     return this.item.length === 0
//   }

// }
// let fruits = new Stack(["apple", "banana", "orange"])

// console.log(fruits.push("pineapple"));
// console.log(fruits.pop());
// console.log(fruits.isEmpty());

//10-mashq
// class Vehicle {
//   constructor(speed) {
//     this.speed = speed
//   }
//   getspeed() {
//     return this.speed
//   }
// }
// class Car extends Vehicle {
//   constructor(speed, color, name) {
//     super(speed)
//     this.color = color
//     this.name = name
//   }
//   fuel() {
//     return (`color: ${this.color}
//   name: ${this.name}
//   speed: ${this.getspeed()}`)
//   }
// }

// let specifications = new Car("40км/ч", "red", "chevrolet")

// console.log(specifications.fuel());

//11-mashq
// class Animal {
//   constructor(name, species) {
//     this.name = name
//     this.species = species
//   }
//   speak() {
//     return (`Animal: ${this.name}
//       Speak: ${this.species}`)
//   }
// }
// let dog = new Animal("Dog", "гав-гав")
// let cat = new Animal("Cat", "мяу");
// let lion = new Animal("Lion", "р-р-р");
// console.log(dog.speak());
// console.log(cat.speak());

//12-mashq
// class Product {
//   constructor(name, price) {
//     this.name = name
//     this.price = price
//   }
//   static filterByMaxPrice(products, maxPrice) {
//     return products.filter(product => product.price <= maxPrice)
//   }
//   static filterByPriceRange(products, min, max) {
//     return products.filter(product => product.price >= min && product.price <= max)
//   }
// }
// let products = [
//   new Product("phone", 500),
//   new Product("laptop", 1200),
//   new Product("mouse", 20),
//   new Product("monitor", 300),
// ]
// console.log(Product.filterByPriceRange(products, 100, 600));


//13-mashq
// class User {
//   #token = ""
//   constructor(username, password){
// this.username = username
// this.password = password
//   }
// login(username, password){
// if(this.username !== username){
//   return "Username xato"
// }
// if(this.password !== password){
//   return "password xato"
// }
// const token = username + password
// this.#token = token
// return this.#token
// }
// logout(){
//   return this.#token = null
// }
// }
// let user = new User("Lyuci788", "Ly7c8$788Genshin")
// console.log(user.login("Lyuci788", "Ly7c8$788Genshin"));

//14-mashq

// class Flight {
//   constructor(flightNumber, departureTime, destination, seats = 10) {
//     this.flightNumber = flightNumber
//     this.departureTime = departureTime
//     this.destination = destination
//     this.availableSeats = seats
//   }

//   bookSeat() {
//     if (this.availableSeats > 0) {
//       this.availableSeats--
//     }
//   }

//   cancelSeat() {
//     this.availableSeats++
//   }

//   getAvailableSeats() {
//     return this.availableSeats
//   }
// }

// let flight = new Flight("HY-101", "10:30", "Moscow", 5)
// flight.bookSeat()
// flight.bookSeat()
// console.log(flight.getAvailableSeats());

//15-mashq

// class Course{
// constructor(courseName, coursCode){
//   this.coursCode = coursCode
//   this.courseName = courseName

// }
// addStudent(student){
// return (`
//   courseName: ${this.courseName}
//  coursCode: ${this.coursCode}
//  student: ${student} `)
// }

// clearStudent(){
// return (`
//   courseName: ${this.courseName}
//  coursCode: ${this.coursCode}
//  student: ${null} `)
// }
// }
// let coursInfo = new Course("Najot talim", "49372")
// console.log(coursInfo.clearStudent("Fadida"));

//16-mashq
// class Wallet {
//   constructor(balanse) {
//     this.balanse = balanseN
//   }

//   addFunds(amout) {
//     this.balanse += amout
//     return this.balanse
//   }
//   spendFuns(amout) {
//     if(this.balanse > amout){
//        this.balanse -= amout
//        return this.balanse
//     }else{
//       return "error"
//     }
   
    
//   }
// }
// let myWallet = new Wallet(1900)
// console.log(myWallet.spendFuns(10040));

//17-mashq

// class Notification{
//   myNotification = []
//   constructor(massage,date){
//     this.date = date
//     this.massage = massage
//   }
//   setNotification(){
//     this.myNotification.push({messagr: this.massage, date: this.date})
//     return this.myNotification
//   }

//     clearNotification(){
//     this.myNotification = []
//     return this.myNotification
//   }
// }
// let notification = new Notification("Nega darga kelmading", new Date())
// console.log(notification.setNotification());
