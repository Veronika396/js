// console.log("успішно"); 
// console.info("інформація");
// console.error("помилка");
// console.warn("обережно");

// var storona = prompt("Введіть сторону квадрата: ");
// var perumetr = storona*4;
// alert("Периметр квадрата = "+perumetr);
// console.log(perumetr);

// var a =  prompt("Введіть 1 : ");
// var b =  prompt("Введіть 2 : ");
// alert(a+b);

// var year = 2025;
// var mouth = 11;
// var day = 27;

// var yearHe = prompt("Введіть рік: "); //2009
// var mouthHe = prompt("Введіть місяць : "); //3
// var dayHe = prompt("Введіть день: "); //10

// alert("Тобі точно є : " + (year - yearHe)+ "років " + (mouth-mouthHe) + "місяців " + (day-dayHe) + "дні");

// var numb = 5;   // number
// var numb2 = "48754398493"; // string

// var numb = Number(prompt("введіть номер")); // метод Number - приведення до числа

// var bob = Number.parseInt(prompt("введіть номер")); //parseInt - виведе ціле число (15)
// console.log(bob);
// var bob1 = Number.parseFloat(prompt("введіть номер")); //parseFloat - виведе число з плавачую комою (15.6)
// console.log(bob1);

// var num = Math.abs(-5); //модуль числа
// alert(num);

// var num2 = prompt("Введи число: "); // округлення.
// alert(Math.round(num2));

// var num3 = Math.sqrt(121); // корінь числа
// alert(num3);

// var num4 = Math.pow(3, 2); // степінь
// alert(num4);

// var num5 = Math.cbrt(121); // кубічний корінь
// alert(num5);

// var num6 = Math.max(3, 4, 5, 6, 7); // максимальне
// alert(num6);

// var num7 = Math.min(3, 4, 5, 6, 7); // мінімальне
// alert(num7);

// var num8 = Number.parseInt(Math.random()*100); //рандом
// alert(num8); 

// var gg = Math.PI()

// let age = prompt("введи свій вік");

// if(age == 16 || age <= 20 ){ // || - or
//     alert("ти підліток");
// }

// else if(age < 18){
//     alert("ти дитина!");
// }

// else if(age >= 60){
//     alert("ти пенсіонер!");
// }

// else if(age < 0){
//     alert("тебе не існує!");
// }

// else if(age > 200){
//     alert("не вірю! ти оззі");
// }

// else{
//     alert("error");
// }

// var bob = prompt("введіть улюблене число 1-10");

// if(bob == 1 && bob == 3 && bob == 5){
//     alert("це непарні числа");
// }

// else if(bob !== 2 && bob !== 4 && bob !== 6){
//     alert("це парні числа");
// }

// var bob = 0;
// var sula = 0;

// var n1 = prompt("2+2");

// if(n1 === "4"){
//     bob +=10;
//     alert("good");
// }

// else if(n1 === "чотири"){
//     bob +=1;
//     alert(" good");
// }

// else if(n1 === "four"){
//     bob +=1;
//     alert("no good");
// }

// else{
//     alert("error");
// }

// var n2 = prompt("питання2 : 1)hjhiu. 2)uiiouhn. 3)uihn");

// if(n2 === "kmlkm"){
//     bob +=1;
//     alert("good");
// }

// else if(n2 === "nolnm"){
//     bob -=1;
//     alert("no good");
// }

// else if(n2 === "mpiom"){
//     bob -=1;
//     alert("no good");
// }

// if(sula>5){

// }

// else if(sula<5)

// alert(sula);

// var n1 = Number(prompt("Введи число від 1 до 12 щоб дізнатися місяць?"));

// switch(n1){
//     case 1: 
//         alert("січень!");
//         break;
//     case 2: 
//         alert("лютий!");
//         break;
//     case 3: 
//         alert("березень");
//         break;
//     case 4: 
//         alert("березень");
//         break;
//     case 5: 
//         alert("березень");
//         break;
//     case 6: 
//         alert("березень");
//         break;
//     case 7: 
//         alert("березень");
//         break;
//     case 8: 
//         alert("березень");
//         break;
//     case 9: 
//         alert("березень");
//         break;
//     case 10: 
//         alert("березень");
//         break;
//     case 11: 
//         alert("березень");
//         break;
//     case 12: 
//         alert("березень");
//         break;

//     default:
//         alert("error!");
// }

// var bob = true;

// while (bob) {
//     var n1 = Number(prompt("Введи число від 1 до 12 щоб дізнатися місяць?"));

//     switch (n1) {
//         case 1:
//             alert("січень!");
//             break;
//         case 2:
//             alert("лютий!");
//             break;
//         case 3:
//             alert("березень");
//             break;
//         case 4:
//             alert("березень");
//             break;
//         case 5:
//             alert("березень");
//             break;
//         case 6:
//             alert("березень");
//             break;
//         case 7:
//             alert("березень");
//             break;
//         case 8:
//             alert("березень");
//             break;
//         case 9:
//             alert("березень");
//             break;
//         case 10:
//             alert("березень");
//             break;
//         case 11:
//             alert("березень");
//             break;
//         case 12:
//             alert("березень");
//             break;

//         default:
//             alert("error!");
//             bob = false
//     }


// }

// for(старт, кінець, крок)
// i++ === +1


// for(let i = 1; i <= 10; i++){
//     console.log(i);
// }

// var game = true;

// while(game){
//     var n1 = prompt("Ти хочеш продовжити гру?");

//     if(n1 === "yes"){
//         alert("гра продовжується");
//     }
//     else{
//         game = false;
//     }
// }

// var i = 2;

// while (i <= 10) {
//     if (i % 2 === 0){
//         console.log(i);
//     }
// }
// // Масиви

// var mass = [1, 4, 55, 34, 2, 6];
// //            0         1    
// var bob = ["banana", "apple"];

// var clients = ["Олег", "Сашко", "Назар", "Матвій", "Олег", "Віктор", "Сашко", "Назар", "Матвій", "Олег", "Віктор", "Сашко", "Назар", "Матвій", "Олег", "Віктор", "Сашко", "Назар", "Матвій","Олег", "Віктор", "Сашко", "Назар", "Матвій", "foefkpokjpo"];

// console.log(mass[3]); //виведення елементу масиву


// console.log(clients.length); // довжина масиву


// for(let i=0; i <= clients.length; i++){ // виведення всіх елементів масиву
//     console.log(clients[i]);
// }


// let i = 0;
// while(i <= clients.length){  // виведення всіх елементів масиву
//     i++;
//     console.log(clients[i]);
// }


// //.  і - елемент масиву.    clients - масив
// for(let i of clients){
//     console.log(i);
// }

// var clients = ['Oddi', 'Lukas', 'Will', 'Hoper'];
// console.log(clients[1]);
// console.log(clients[3]);

// var clients = ['Odi', 'Lukas', 'Will', 'Hoper', 'Ronaldo'];
// console.log(clients); // виведення всього масиву

// var bob = clients.join(', '); // об'єднання елементів масиву в рядок
// console.log(bob);

// var bob2 = bob.split(', '); // розділення рядка на масив
// console.log(bob2);

// var bob3 = clients.indexOf('Will'); // пошук індексу елемента в масиві
// console.log(bob3);

// var bob4 = clients.includes('Oddi'); // перевірка чи є елемент в масиві
// console.log(bob4);

// console.log(clients);
// clients.push('Bober'); // додавання елемента в кінець масиву
// console.log(clients);

// clients.pop(); // видалення останнього елемента з масиву
// console.log(clients);

// clients.shift(); // видалення першого елемента з масиву
// console.log(clients);

// clients.unshift('Anna'); // додавання елемента в початок масиву
// console.log(clients);

// clients.splice(2, 2); // видалення елемента за індексом (1 - індекс, 1 - кількість елементів для видалення)
// console.log(clients);

// clients.slice(0, 2); // створення нового масиву з частини існуючого (0 - початковий індекс, 2 - кінцевий індекс)
// console.log(clients);

// let arr1 = [1, 2, 3];
// let arr2 = [9, 9, 6];

// console.log(arr1);
// console.log(arr2);

// let arr3 = arr1.concat(arr2);
// console.log(arr3); // об'єднання двох масивів

// // масив      0         1        2          3        4        5       6          7             8
// var bob = ["Ronaldo", "Messi", "Neymar", "Mbappe", "Salah", "Kane", "Modric", "De Bruyne", "Lewandowski", "Haaland", "Benzema", "Sterling", "Son", "Vardy", "Coutinho", "Griezmann", "Dybala", "Insigne", "Zlatan", "Rashford", "Sancho"];
// console.log(bob); // виведення всього масиву
// console.log(bob[1]);  // виведення елемента за індексом


// var bob1 = [12, 10, 9, 10, 12, 11]; // масив з числами
// console.log(bob1); // виведення всього масиву з числами
// console.log(bob1[3]); // виведення елемента за індексом

// console.log(bob.length); // довжина масиву
// console.log(bob1.length); // довжина масиву з числами


// //.    початок,   кінець,     крок i++ +1
// for(let i = 0; i < bob.length; i++){ // виведення всіх елементів масиву
//     console.log("Сьогодні грає: " + bob[i]);
// }
// //.  і - елемент масиву.    bob - масив
// let i = 0;
// while(i < bob1.length){  // виведення всіх елементів масиву з числами
//     console.log("Оцінка: " + bob1[i]);
//     i++;
// }
// function bob(){
//     console.log("hello world");
// }
// bob();

// function bob1(name, age){
//     console.log("Привіт " + name + ", тобі " + age + " років");
// }

// bob1("Олег", 16);
// bob1("Сашко", 18);
// bob1("Назар", 20);

// function sum(a, b){
//     return a + b;
// }

// console.log(sum(5, 10));
// console.log(sum(20, 30));
// console.log(sum(100, 200));

// function sayHello() {
//     console.log("Hello");
// }
// sayHello();


// function sum(a, b) {
//     return a + b;
// }
// sum(9908909, 10897878989);


// function bob(num) {
//     if (num % 2 === 0) {
//         console.log("Positive");
//     }
//     else if (num % 2 !== 0) {
//         console.log("Negative");
//     }
// }
// var num = prompt("Введіть число: ");
// bob(num);

// function printRange(n) {
//     for (let i = 1; i <= n; i++) {
//         console.log(i);
//         var sum;
//         sum += i;
//     }
// }
// var n = Number(prompt("Введіть число: "));
// printRange(n);

// function checkNumber(num) {
//     if (num > 0) {
//         console.log("Positive");
//     }
//     else if (num < 0) {
//         console.log("Negative");
//     }
//     else {
//         console.log("Zero");
//     }
// }

// var num = Number(prompt("Введіть число: "));
// checkNumber(num);

// function bob() { // звичайна функція
//     console.log("hello bob");
// }

// const bob2 = () => console.log("hello bob2"); // стрілочна функція



// function suma(a, b) { // звичайна функція
//     return a + b;
// }

// const suma2 = (a, b) => a + b; // стрілочна функція

// function perevirka(number) {
//     if (number > 0) {
//         console.log("positive");
//     }
//     else if (number < 0) {
//         console.log("negative");
//     }
//     else {
//         console.log("zero");
//     }
// }

// const perevirka2 = (number) => {
//     if (number > 0) {
//         console.log("positive");
//     }
//     else if (number < 0) {
//         console.log("negative");
//     }
//     else {
//         console.log("zero");
//     }
// }

// function mass(arr) {
//     for (let i of arr) {
//         console.log(i);
//     }
// }

// const mass2 = (arr) => {
//     for (let i of arr) {
//         console.log(i);
//     }
// }

// var bob = 1;

// if (bob === 1) {
//     bob();
// }
// else if (bob === 2) {
//     console.log(suma(5, 10));
// }


// for (let i = 0; i < 5; i++) {
//     perevirka(i - 2);
// }

// while (bob <= 3) {
//     mass([1, 2, 3, 4, 5]);
//     bob++;
// }
// var arr = [10, 20, 30, 40, 50];
// mass(arr);
// function factorial(n) {
//     if (n === 0) {
//         return 1;
//     }
//     else {
//         return n * factorial(n - 1);
//     }
// }   

// const factorial2 = (n) => {
//     if (n === 0) {
//         return 1;
//     }
//     else {
//         return n * factorial2(n - 1);
//     }
// }

// //1
// function yarik (){
//     console.log("hello yarik");
// }

// //2
// function ronaldo (a,b){
//     return a*b;
// }

// //3
// function messi (num){
//     if(num % 2 ===0){
//         console.log("парне");
//     }
//     else{
//         console.log("непарне");
//     }
// }
// const user = {
//     name: "Роналдо",
//     age: 40,

//     sayHello() {
//         console.log("Привіт, мене звати " + this.name + ", мені " + this.age + " років.");
//     },

//     ageUp() {
//         this.age = 43;
//     },

//     sayHello() {
//         console.log("Привіт, мене звати " + this.name + ", мені " + this.age + " років.");
//     }
// };




// var probig = 120000;

// Об'єкти

// const Car = {
//     color: "black",
//     motor: 2.2,
//     nomer: "AX0001AA",
//     marka: "BMW",
//     model: "M5 F90",
//     cash: 5000000,
//     probig: probig,
//     kolesa: 4,
//     tuting: "carbon turbina",
//     tonirovka: true,
//     dtp: true,
//     inshe: ["було дтп", "2 власника", "опис салону"]
// }

// delete Car.dtp;

// probig = 120300;


// for(const bob in Car){console.log(Car[bob]);}


// const cocacola = {
//     name: "CocaCola",
//     sostav: ["f13", "sugar", "surop", "water", "gaz", "sol", "inshe"],
//     tup: "gazirovka",
//     vmistL: 2,
//     cashEvro: 2,
//     vik: "6+"
// }

// for(const key in cocacola){
//     console.log(key);
// }

// for(const value in cocacola){
//     console.log(cocacola[value]);
// }







// const cocacola = {
//     name: "CocaCola",
//     sostav: ["f13", "sugar", "surop", "water", "gaz", "sol", "inshe"],
//     tup: "gaz",
//     vmistL: 2,
//     cashEvro: 2,
//     vik: "6+"
// }

// for(const key in cocacola){ //1
//     console.log(key);
// }

// const key = Object.keys(cocacola); //2
// const values = Object.values(cocacola);
// const bob = Object.entries(cocacola);
// console.log(bob);




// const product = {
//     name: "Coca-Cola",
//     pricedollar: 40,
//     volume: "0.5L"
// };

// for (let key in product) {
//     console.log(key);  // 1+
// }

// for (let key in product) {
//     console.log(product[key]); // 2 +
// }

// const keysArray = Object.keys(product);
// console.log(keysArray.length); // 3 +

// const valuesArray = Object.values(product);
// for(let i=0; i<=3; i++){
//     console.log(valuesArray[i]); // 4 +-
// }

// const entries = Object.entries(product);
// for(let i=0; i<=3; i++){
//     console.log(entries[i]); // 5 +-
// }

// const prices = {
//     cola: 40,
//     fanta: 38,
//     sprite: 39
// };

// const allPrices = Object.values(prices);
// let totalSum = 0;
// for(let i=0; i<=3; i++){
//     totalSum += allPrices[i]; // 6 +-
// }
// console.log("Total:", totalSum);

// const stock = {
//     cola: 10,
//     fanta: 5,
//     sprite: 0
// };

// for (let key in stock) {
//     stock[key] = stock[key] + 1;
// }
// console.log(stock); // 7+




// 1) Копія масиву
// Створи копію через spread і додай 4 у копію.
// Переконайся, що оригінал не змінився.

// ... - операція spread

// var arr = [1, 2, 3]; //1 2 3

// var arr2 = [...arr, 4]; // 1 2 3 4 

// var arr3 = [5, ...arr, 4]; // 5 1 2 3 4 


// 2) Об’єднання масивів
// Є два масиви:
// Зроби result = ["a","b","c","d"] через spread.

// var a = ["a", "b"];
// var b = ["c", "d"];

// var result = [...a, ...b, "v", "n"]; // ["a","b","c","d", "v", "n"]

//Об'єкти
// // 1) Копія Об'єкт
// const product = {
//     name: "Coca-Cola",
//     pricedollar: 40,
//     volume: "0.5L"
// };

// const product2 = {
//     ...product,
//     sostav: ["trtdr", "dfdfff"],
//     sale: "1+1=2"
// };


// // 2) Об’єднання Об'єкт
// const a = { x: 1 };
// const b = { y: 2 };

// const c = {...a, ...b, z:4}; // { x: 1, y: 2 }


// const user = {
//   name: 'Mango',
//   age: 20,
//   hobby: 'html',
//   premium: true,
// };

// const { name, age, hobby = 'skydiving', premium = false, mood = 'happy' } = user;

// const bob = Object.keys(user); // отримуємо масив ключів об'єкта user ['name', 'age', 'hobby', 'premium']
// bob.length;

// for (const key of bob) {
//   console.log(key + ': ' + user[key]);
// }







// Деструктуризація об'єкта
const user = {
  name: 'Ronaldo',
  age: 20,
  hobby: 'html',
  premium: true,
};

const name1 = user.name;
const age2 = user.age;          //  =>    const { name, age, hobby, premium } = user; - деструктуризація об'єкта
const hobby3 = user.hobby;
const premium4 = user.premium;


const {name, age, hobby, premium, mood} = user; // undefined - якщо такого ключа немає в об'єкті, то буде undefined

const { name: userName, age: userAge, hobby: userHobby, premium: userPremium} = user;  // деструктуризація об'єкта з новими іменами змінних

const {name3, ...rest} = user; // оператор rest - збирає всі інші ключі в об'єкт rest


// Деструктуризація масиву
const mass = [1, 2, 3, 4, 5];

const aa = mass[0];
const bb = mass[1];
const cc = mass[2];          // => const [a, b, c, d, e] = mass; - деструктуризація масиву
const dd = mass[3];
const ee = mass[4];

const [an, bn, cn, dn, en, r = 6] = mass; // деструктуризація масиву

const [a: a1, b: b1, c: c1, d: d1, e: e1] = mass; // деструктуризація масиву з новими іменами змінних

const [a3, b4, ...rest2] = mass; // оператор rest - збирає всі інші елементи в масив rest