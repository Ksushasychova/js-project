// // функції 
// // declaration

// function showMessage(name,city) {
//     console.log("Hello, my name is " + name + " I'm from " + city)
// }
// showMessage("Ksusha", "Kyiv");
// showMessage("Olga", "Kyiv");

// //expression
// const sayHello = function () {
//     let message = "hello, my name is Ksusha"
//     console.log(message)
// }
// sayHello();

// // + глобльна змінна 
// const username_global = "global username "
// const sayHello_global = function () {
//     let message = "hello, my name is "
//     console.log(message + username_global)
// }
// sayHello_global();

// // 
// function sum(a, b) {
//     let c = a+b
//     return c;
// }
// let result = sum(7, 8);
// console.log(result);

// // 
// const testFunction = function(a, b){
//     console.log("a :", a)
//     console.log("b :", b)
// }
// testFunction(5, 8);
 
// порядок виконання коду
// const a = function () {
//     c()
//     console.log("function a");
//     b()
// }

// const b = function () {
//     console.log("function b");
// };

// const c = function () {
//     console.log("function c");
// }

// a() // в цьому кейсі виконається спочатку c, потім b, потім a 

// аргументи і rest
// const addName = function () {
//     const arg= Array.from(arguments)
//     console.log(arguments)
//     console.log(arg)
// }
// addName(33, 333, 33333, 3333)


// const addName = function (...arg) {
//   console.log(arg)
// }
// addName(33, 333, 33333, 3333)

// callbacks
// function ask(qustion, ok, no) {
//     if (confirm(qustion)) {
//         ok();
//     }
//     else {
//         no();
//     }
// }
// function showOk() {
//     console.log("You said yes");
// }

// function showCancel() {
//     console.log("You said No");
// }
// ask ("yes or no?", showOk, showCancel)

// high order functions (hof)
// const sayHi = function (name) {
//     console.log(`sayHi, ${name}`);
// };
// // sayHi("Anna");
// const searchName = function (callback) {
//     const name = "Ivan";
//     callback(name);
// };
// searchName(sayHi); 

// function checkAge(age) {
//     if (age > 18) {
//         return console.log("Do you want to buy an alcohol?")
//     }
//         return console.log("Bye,child!")
//     }

// checkAge(1)
// checkAge(121)

// ретерн не обовʼязково має щось повертати 
// function checkCity(city) {
//     if (city == "Kyiv") {
//         return;
//     }
//         return console.log("Ну і їдь назад")
// }
// checkCity("Kyiv")
// // checkCity("dnipro")


// стрілкові функції
// const checkUserCity = (city) => {
//     if (city == "Kyiv")
//     {
//         return console.log("WoW");
// }
//     return console.log("So bad")
// }

// checkUserCity("Kyiv")

// const a = () => {
//     console.log("a");
// }; 

// const b = () => {
//     console.log("b");
// };

// const c = () => {
   
//     console.log("c");
//      a()
//     b()
// };
// c() в цьому кейсі викличеться функція с, яка виведе С, а потім викличе А і B


// console.log(document)
// const inputRef = document.querySelector('input[name="number"]')
// const buttontRef = document.querySelector("button");

// buttontRef.addEventListener('click', () => {
//     console.log(inputRef.value)
// });



const addNumber = (number) => { 
    let sum = Number(number) + 10
    return console.log(sum)
}
const inputRef = document.querySelector('input[name="number"]')
const buttontRef = document.querySelector("button");

buttontRef.addEventListener('click', () => addNumber(inputRef.value)
)

