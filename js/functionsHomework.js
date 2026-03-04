// // Перепишіть функцію, використовуючи '?' або '||'
// function checkAge(age) {
// if (age > 18) {
// return true;
// } else {
// return confirm('Батьки дозволили?');
// }
// }
// checkAge(12)

// function checkAge(age) {
// return (age > 21) ? true : confirm('Батьки дозволили?');
//     }

// checkAge (2221)


// ретерн не обовʼязково має щось повертати 
// function checkCity(city) {
//  return (city == "Kyiv")  ? true : console.log("Ну і їдь назад")
// }
// // checkCity("Kyiv")
// // checkCity("dnipro")

// Напишіть функцію min(a, b), яка повертає менше з двох чисел a та b.

// function getMin(a, b) {
//     return a < b ? a : b;
// }

//  console.log(getMin(1, 3));


// Перепишіть з використанням стрілкових функцій
// Замініть Функціональні Вирази на стрілкові функції у коді нижче:
// function ask(question, yes, no) {
// if (confirm(question)) yes();
// else no();
// }
// ask(
// "Ви згодні?"
// ,
// function() { alert("Ви погодились."); },
// function() { alert("Ви скасували виконання."); }
// );

// const ask = (question, yes, no) => {
//     return confirm(question) ? yes : no;
// }
//     сonsole.log(ask("Ви згодні?",
//     "так", "ні"))


    const ask = (question, yes, no) => {
  return confirm(question) ? yes() : no();
};
ask(
"Ви згодні?"
,
function() { alert("Ви погодились."); },
function() { alert("Ви скасували виконання."); }
);
