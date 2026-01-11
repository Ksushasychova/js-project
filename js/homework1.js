// // 1
// Робота зі змінними
// Оголосіть дві змінні: name та city.
// Присвойте значення "Іван" змінній name.
// Скопіюйте значення зі змінної name в city.
// Виведіть значення змінної city, використовуючи функцію console.log (яка повинна показати “Іван”).

let name = "Іван";
let city = 'Київ';
console.log(city);

// 2
//Який буде результат виконання скрипта?

// let name = "Olga"; Olga
// console.log(`привіт ${1}`); // привіт 1
// console.log(`привіт ${"name"}`); // привіт name
// console.log(`привіт ${name}`); // привіт Olga

// 3
// Видобути число зі змінних

let a = "5";
let b = "13cvb";
let Ksusha = "12.5px";
let c = "sxdcfgv";
console.log(Number.parseInt(a));
console.log(Number.parseInt(b));
console.log(Number.parseFloat(Ksusha)); 
console.log(parseInt(c));

// 4
// вивести в консоль тип

console.log(typeof (a));
console.log(typeof (b));
console.log(typeof (Ksusha));
console.log(typeof (c));

// 5
// Зробіть, щоб 0.1 + 0.2 = 0.3
console.log((0.1 * 10 + 0.2 * 10) / 10);

//6
// Поверніть найбільше число с набору

console.log(Math.max(10, 12, 23, 12.1));

//7
// Поверніть випадкове число в діапазоні від 2 до 4

console.log(Math.random() * ((4 - 2) + 2));

// 8
// дізнатись довжину message

const message = "Welcome to Bahamas!";
console.log(message.length);

//9
// вивести в консоль message  великими літерами

console.log(message.toUpperCase());

//10
// створити пустий об*єкт
// додати туди ім*я, вік і місто
// вивести результат в консоль
// видалити місто
// додати буль з ключем: like flowers
// вивести результат в консоль


let abc = {}
abc.name = 'kseniia'
abc.age = '24'
abc.city = 'Kyiv'
console.log(abc);

delete abc.city
console.log(abc);

abc["like flowers"] = true;
console.log(abc);

//11
// За допомогою циклу  “for…in” вивести в консоль ключі і значення об*єкта
for (let key in abc)
    console.log(key);

for (let key in abc)
    console.log(abc[key]);
