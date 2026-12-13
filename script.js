
// 5.1

//let num = Math.sqrt(127);
//let result = Math.round(num);

//console.log(result);

// 5.2


//let randomNum = Math.floor(Math.random() * 50) + 1;

//console.log(randomNum);


//  5.3

//let square = Math.pow(56.23, 2);
//let wholePart = Math.trunc(square);

//console.log(wholePart);


//  5.4


//let bigNum = 98;

//let isBig = bigNum > 100;

//console.log(isBig);


//  5.5


//let number = 8;

//let notBetween = number < 10 || number > 50;

//console.log(notBetween);


// 5.6


//let gender = "female";

//if (gender === "female") {
//console.log("მდედრობითი სქესი");
//} 
//else if (gender === "male") {
// console.log("მამრობითი სქესი");
//} 
//else {
//console.log("გაურკვეველი სქესი");
//}


// 5.7

//let animal = "სპილო";

//if (animal !== "სპილო") {
//console.log("ეს ცხოველი სპილო არაა");
//} else {
//console.log("ეს ცხოველი სპილოა");
//}


// 5.8


//let num1 = 99;
//let num2 = 19;

//if (num1 > num2)("num1 მეტია num2-ზე");
//}
// else if (num1 < num2) {
// console.log("num1 ნაკლებია num2-ზე");
//}
// else {
// console.log("num1 ტოლია num2-ის");
//}


//  5.9


//let month = 7;

// if ((month > 0 && month < 3) || month === 12) {
// console.log("ზამთარია");}
// else if (month >= 3 && month <= 5) {
// console.log("გაზაფხულია");}
// else if (month >= 6 && month <= 8) {
// console.log("ზაფხულია");} 
// else if (month >= 9 && month <= 11) {
// console.log("შემოდგომაა");}


// 5.10


//let season = "winter";

// switch (season) {
// case "winter":
// console.log("ზამთარია");
// break;
// case "spring":
// console.log( "გაზაფხულია");
// break;
// case "summer":
// console.log("ზაფხულია");
// break;
// case "autumn":
// console.log( "შემოდგომაა");
// break;
// default:
// console.log("წლის პერიოდი არაა განსაზღვრული");
//}


//  5.11
//let clock = 23;
//let dayPeriod;

//if (clock >= 0 && clock < 12) {
//    dayPeriod = "AM - დღე-ღამის პირველი პერიოდია";
//}
// else {
//    dayPeriod = "PM - დღე-ღამის მეორე პერიოდია";
//}

//console.log(dayPeriod);

// 5.12


//let dayPeriod2 =
//    (clock >= 0 && clock < 12)
//   ? "AM - დღე-ღამის პირველი პერიოდია"
//   : "PM - დღე-ღამის მეორე პერიოდია";

//console.log(dayPeriod2);

//5.13


//let string = "ეს არის სატესტო ტექსტი";

//if (string.length > 100) {
//    console.log("ტექსტის სიგრძე აჭარბებს დაშვებულ ნორმას");
//}
// else {
//    console.log("ტექსტის სიგრძე დაშვებული ნორმის ფარგლებშია");
//}

//  5.14


//let arr = [-7, 55.4, 33, 102];

//if (arr.length > 10) {
//    console.log( "ეს მასივი ვერ დამუშავდება");
//}
// else {

//    let sum = 0;

//    for (let i = 0; i < arr.length; i++) {
//        sum += arr[i];
//    }

//   console.log(sum);}


// 5.15


//let phone = "+995 551 169 534";

//if (phone.slice(0, 4) === "+995") {
//   console.log("ეს ქართული ტელეფონის ნომერია");
//} 
//else {
//    console.log( "ეს არ არის ქართული ტელეფონის ნომერი");
//}


// 5.16


//let myPhone = "551 169 534";

//let myPhoneIndex = myPhone.substr(0, 3);

//let indexOfBeeline = [
//    "568",
//    "571",
//   "574",
//    "579",
//    "592",
//    "597"
//];

//if (indexOfBeeline.includes(myPhoneIndex)) {
//   console.log( "ბილაინის ნომერია");
//} 
//else {
//    console.log("გაურკვეველი ოპერატორი");
//}


// 5.17


//let indexOfMagti = [
//    "599",
//    "511",
//    "551",
//    "591",
//    "595",
//    "596",
//    "598"
//];

//let indexOfSilknet = [
//   "577",
//    "593",
//    "555",
//    "557",
//    "558",
//    "514",
//    "570"
//];

//if (indexOfMagti.includes(myPhoneIndex)) {
//    console.log("მაგთი");
//}
//else if (indexOfSilknet.includes(myPhoneIndex)) {
//   console.log("სილქნეტი");
//}
//else if (indexOfBeeline.includes(myPhoneIndex)) {
//    console.log("ბილაინი");
//}
//else {
//    console.log("ოპერატორი ვერ განისაზღვრა");
//}


//5.18


//const delayedNotification = () => {
//    setTimeout(() => {
//        console.log("თქვენი შეკვეთა შესრულებულია");
//    }, 2000);
//};

//delayedNotification();

//5.19

//let timerId = setInterval(() => {
//    console.log("პროცესი ჯერ არ დასრულებულა");
//}, 1000);

//setTimeout(() => {
//    clearInterval(timerId);
//    console.log("პროცესი დასრულებულია");
//}, 10000);

//5.20

//setInterval(() => {
//    let currentTime = new Date();
//    console.log(currentTime.toLocaleTimeString());
//   }, 1000); 