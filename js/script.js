/*
This is a multi-line comment
that spans multiple lines
*/


/* // Number.isNaN() - перевіряє чи значення є NaN (Not-a-Number)
let a = 31;
const number = Number("51");
console.log(Number.isNaN(number))
 * /

/* 
// parseInt() - перетворює рядок в ціле число
console.log(Number.parseInt("100px")) // 100
 * /

/* 
// parseFloat() - перетворює рядок в число з плаваючою крапкою
console.log(Number.parseFloat("12.5em5")) // 12.5
 * /

* 
// toFixed() - округляє число до вказаної кількості знаків після коми і повертає рядок
const num = 12.34567;
console.log(num.toFixed(2)) // "12.35"
*/

 /* // складання з крапкою
console.log(0.1 + 0.2); // 0.30000000000000004
console.log((0.1*10 + 0.2*10)/10); // 0.3
*/
 
// Math - вбудований об'єкт для математичних операцій

// // Math.floor(num) - округляє число вниз до найближчого цілого
// console.log(Math.floor(4.7)); // 4

// // Math.ceil() - округляє число вгору до найближчого цілого
// console.log(Math.ceil(4.3)); // 5

// // Math.round() - округляє число до найближчого цілого
// console.log(Math.round(4.5)); // 5
// console.log(Math.round(4.4)); // 4

// // Math.random() - повертає псевдовипадкове число від 0 (включно) до 1 (виключно)
// console.log(Math.random()); // 0.0 - 0.9999999999999999

// // Math.max() - повертає найбільше число з набору аргументів
// console.log(Math.max(1, 3, 2, 8, 5)); // 8

// // Math.min() - повертає найменше число з набору аргументів
// console.log(Math.min(1, 3, 2, 8, 5)); // 1


// // String - вбудований об'єкт для роботи з рядками

// let str = "  Hello, World!  ";
// let str2 = 'Одинарні лапки допустимі також';
// let phrase = `Шаблонні рядки підтримують вкладені вирази: ${str}`; 
// let hello = `привіт ${phrase} `; 
// // console.log(phrase);
// const message = "hello" + " test " + "str2";
// console.log(message); // "hello test str2"

// let result;
// result = 5 + "5"; // "55" - конкатенація
// console.log(result);
// console.log(typeof result); // "string"


// result = 5 + 5 + "2" ; // "525" - конкатенація
// console.log(result);
// console.log(typeof result); // "string"

// Методи строк:
// length - довжина рядка
// toUpperCase() - перетворює рядок в верхній регістр
// toLowerCase() - перетворює рядок в нижній регістр
// indexOf() - повертає позицію першого входження підрядка
// includes() - перевіряє чи містить рядок підрядок
// trim() - видаляє пробіли з початку і кінця рядка
// slice() - витягує частину рядка за індексами

const message = "  Hello, World!  ";
// console.log(message.length); // 17
// console.log(message.toUpperCase()); // "  HELLO, WORLD!  "
// console.log(message.toLowerCase()); // "  hello, world!  "
// console.log(message.indexOf("World")); // 9 
// console.log(message.includes("Hello")); // true
// console.log(message.trim()); // "Hello, World!" - видаляє пробіли з початку і кінця рядка

// Обʼєкти

let obj = {
    city : "Kyiv",
    population: 2950000,
    country: "Ukraine",
    "Ksusha likes": true
};

// console.log(obj); // { city: 'Kyiv', population: 2950000, country: 'Ukraine', 'Ksusha likes': true }"
// console.log(obj.city); // "Kyiv"
// console.log(obj["population"]); // 2950000

// Методи обʼєктів
// delete obj.population; // видаляє властивість population з обʼєкта obj
// // console.log(obj);
// console.log(obj.population); // помилка, тому що властивість видалена

// console.log(obj["Ksusha likes"]); // true

// присвоєння значення властивості
// let user = {};
// user.name = "Ksusha";
// user.age = 24;

// console.log(user); // { name: 'Ksusha', age: 24 }

// // цикл for...in - перебирає властивості обʼєкта
// for (key in obj) {
//     console.log(key);
//     console.log(obj[key]);
// }

// // Впорядкування властивостей обʼєкта
// let codes = {
//     49: "Німеччина",
//     41: "Швейцарія",
//     44: "Великобританія",
//     1: "США"
// }

// for (let code in codes)
// {
//     console.log(code); // 1, 41, 44, 49
//   }
