//

// let arr = [
//   { name: "Ali", age: 20 },
//   { name: "Sara", age: 22 },
// ];

// let namesArray = arr.map((person) => person.name);

// console.log(namesArray);

// function add(a, b) {
//   a + b;
// }
// const total = add(5, 3);
// console.log(total);

// let x = 100;

// function outer() {
//   let x = 200;

//   function inner() {
//     console.log(x);
//   }

//   return inner;
// }

// let result = outer();

// function test() {
//   let x = 300;
//   result();
// }

// test();

// function createCounter() {
//   let count = 0;

//   return function () {
//     count++;
//     return count;
//   };
// }

// const counter = createCounter();

// console.log(counter()); // 1
// console.log(counter()); // 2
// console.log(counter()); // 3

// function createCounter() {
//   let count = 0;

//   function increamnet() {
//     count++;
//     console.log(count);
//   }

//   return increamnet;
// }

// const counter = createCounter();

// counter();
// counter();
// counter();

// function widhtdrwbalance() {
//   let balance = 600;

//   return {
//     widhraw(amount) {
//       balance -= amount;
//       return balance;
//     },

//     checkBalance() {
//       return balance;
//     },
//   };
// }

// const account = widhtdrwbalance();

// console.log(account.widhraw(500));
// console.log(account.checkBalance());

// function createAccount(initialBalance) {
//   let balance = initialBalance;

//   return {
//     deposit(amount) {
//       if (amount <= 0) {
//         return "Invalid deposit amount";
//       }

//       balance += amount;
//       return `Deposited: ${amount}. Balance: ${balance}`;
//     },

//     withdraw(amount) {
//       if (amount <= 0) {
//         return "Invalid withdrawal amount";
//       }

//       if (amount > balance) {
//         return "Insufficient balance";
//       }

//       balance -= amount;
//       return `Withdrawn: ${amount}. Balance: ${balance}`;
//     },

//     checkBalance() {
//       return balance;
//     },
//   };
// }

// const account = createAccount(600);

// console.log(account.checkBalance());
// // 600

// console.log(account.deposit(500));
// // Deposited: 500. Balance: 1100

// console.log(account.withdraw(200));
// // Withdrawn: 200. Balance: 900

// console.log(account.withdraw(1000));
// // Insufficient balance

// console.log(account.checkBalance());
// // 900

// const mobile = {
//   brand: "Samsung",

//   showBrand() {
//     return this.brand;
//   },
// };

// const fn = mobile.showBrand();

// console.log(fn);

// const user = {
//   name: "Aman",

//   greet() {
//     return this.name;
//   },
// };

// const student = Object.create(user);

// student.name = "Rahul";

// console.log(student.greet());

// console.log(user.greet());

// function Student(name, roll, course, fees, parentName) {
//   this.name = name;
//   this.roll = roll;
//   this.course = course;
//   this.fees = fees;
//   this.parentName = parentName;
// }

// // Saare students ka ek array
// const students = [
//   new Student("Aman", 101, "Full Stack", 15000, "Ramesh"),
//   new Student("Rahul", 102, "Web Development", 12000, "Suresh"),
//   new Student("Neha", 103, "React.js", 8000, "Pooja"),
// ];

// // Saare students ko ek saath display karna
// students.forEach(function (student) {
//   console.log(student);
// });

let marks = 25;

// const examResult = new Promise((resolve, reject) => {
//   if (marks >= 33) {
//     resolve("student exam passed");
//   } else {
//     reject("stundet exam failed");
//   }
// });

// examResult
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// function getUser() {
//   return Promise.resolve({
//     id: 101,
//     name: "Dilkash",
//   });
// }

// function getOrders(userId) {
//   return Promise.resolve([
//     { product: "Laptop", price: 50000 },
//     { product: "Mouse", price: 1000 },
//     { product: "Keyboard", price: 2000 },
//   ]);
// }

// getUser()
//   .then((user) => {
//     console.log(user.name);
//     return getOrders(user.id);
//   })
//   .then((orders) => {
//     console.log("Orders:", orders);
//     const total = orders.reduce((sum, order) => {
//       return sum + order.price;
//     }, 0);

//     return total;
//   })
//   .then((totalBill) => {
//     console.log("Total Bill:", totalBill);
//   })
//   .catch((error) => {
//     console.log(error.message);
//   });

// async function getMarks() {
//   return 85;
// }

// async function showMarks() {
//   const marks = await getMarks();

//   console.log(marks);
// }

// showMarks();

// const numbers = [10, 20, 30, 40, 50];

// const result = numbers.find((num) => {
//   return num > 25;
// });

// console.log(result);
// // 30

// async function getUser() {
//   try {
//     const response = await fetch(
//       "https://jsonplaceholder.typicode.com/users/1",
//     );

//     const data = await response.json();

//     console.log(data);
//   } catch (error) {
//     console.log("Error:", error.message);
//   }
// }

// getUser();

const response = await fetch("https://jsonplaceholder.typicode.com/users", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Dilkash",
    email: "dilkash@example.com",
  }),
});

const data = await response.json();

console.log(data);
