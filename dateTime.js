// // // new Date ()

// // let orderDate = new Date();

// // console.log("Order place at:", orderDate.toString());

// // // Specific Date

// // let salesStartDate = new Date("2025-01-24");

// // console.log("Sales start on:", salesStartDate.toString());

// // getFullYear()

// let purchaseDate = new Date("2023-08-27");

// let purchaseYear = purchaseDate.getFullYear();

// let warrantyYears = 2;

// let ExpriryYear = purchaseYear + warrantyYears;

// console.log(ExpriryYear);

let birthday = new Date("2013-05-08");
// let WeekDay = [
//   "sunady",
//   "Monday",
//   "Tuesday",
//   "Wednesday",
//   "Thursday",
//   "Friday",
//   "Saturday",
// ];
// let day = birthday.toLocaleDateString("en-US", {
//   weekday: "long",
// });
// console.log(day);

// let milliseconds = 86400000;

// let seconds = milliseconds / 1000;
// let minutes = milliseconds / 60000;
// let hours = milliseconds / 3600000;
// let days = milliseconds / 86400000;
// let years = milliseconds / 31557600000;

// console.log("Seconds:", seconds);
// console.log("Minutes:", minutes);
// console.log("Hours:", hours);
// console.log("Days:", days);
// console.log("Years:", years);

// let date = Date.now();

// console.log(date);

// let milliseconds = 1789787447828;

// let year = new Date(milliseconds).getUTCFullYear();

// console.log(year);

// let years = Math.floor(milliseconds / 1000 / 60 / 60 / 24 / 365);

// console.log(years);

// let date = new Date();

// let startYear = date.getFullYear() - 56;
// console.log(startYear);

let date = Date.now();

// console.log(date);

millisecond = 1790309871465;

// let seconds = 1790309871.465; // millisecond/1000

// let miniutes = 29838497; // seconds/60

// let hours = 497308.2833333333; // miniutes/60

// let day = 20721.178472222222; // hours/24

// let year = day / 365;

// let years = Math.floor(millisecond / 1000 / 60 / 60 / 24 / 365);

// // console.log(years);

// let currentyear = new Date();

// let satrtYear = currentyear.getFullYear() - 56;
// console.log(satrtYear);

// let currentDate = Date.now();
// console.log(currentDate);

// let startDate = new Date("2026-07-25");
// let curentDate = new Date();
// let difference = curentDate.getTime() - startDate.getTime();
// console.log(difference);

// let days = difference / 1000 / 60 / 60 / 24;
// console.log(Math.floor(days));

let orderDate = new Date("2026-09-13");

let deliveryDate = new Date("2026-09-24");

let difference = deliveryDate.getTime() - orderDate.getTime();

let Expacted_Delievry_Days = difference / 1000 / 60 / 60 / 24;

console.log("Expacted_Delievry_Days:", Expacted_Delievry_Days);

let months = [
  "Jan",
  "Feb",
  "March",
  "April",
  "May",
  "June",
  "July",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// console.log(months[orderDate.getMonth() + 1]);
