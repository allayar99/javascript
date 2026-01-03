
// const title = document.getElementById("title");
// const msg = document.querySelector(".msg");
// const btn = document.getElementById("btn");
// const countEl = document.getElementById("count");

// let count = 0;

// btn.addEventListener("click", () => {
//   count++;
//   countEl.textContent = count;

//   msg.textContent = "Button basildi ✅";
//   title.classList.toggle("big");
//   // class қосып-алып тастау (toggle)
//   title.classList.toggle("red");
//   msg.classList.toggle("green");
// });

// title.classList.toggle("big");

let form = document.getElementById("todoform");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

form.addEventListener("submit", (event) =>{
  event.preventDefault()
  let taskText = taskInput.value.trim()

  if (taskText === "") return;

  let li = document.createElement("li")
  li.classList.add("task-item")
  li.textContent = taskText
  let deleteBtn = document.createElement("button")
  deleteBtn.textContent = "delete"
  deleteBtn.classList.add("delebtn")
  deleteBtn.addEventListener("click", () => {
    li.remove()
  })

  li.appendChild(deleteBtn)
  taskList.appendChild(li)

  taskInput.value = ""
} )






































// console.log("=======================");
// console.log("Bismillah 👍");






































// let mark = 89;

// if( mark >= 90 && mark <= 100 ) {
//     console.log("Your grade: A+");
// } 
// else if  ( mark >= 75 && mark < 90) {
//     console.log("Your grande: B+");
// } 
// else if (mark >= 60 && mark < 75) {
//     console.log("Your grande: C+"); 
// } 
// else if ( mark >= 41 && mark < 60) {
//     console.log("Youe grande: D+");
// }
// else if ( mark >= 0 && mark < 41) {
//     console.log("Youe are FAIL!!!");
// }
// else {
//     console.log("Error");
// }

// let a = 10;
// let b = 3; 
// let c = (a/b);
// console.log(c);

// console.log(parseFloat(c));       //    kasr son qoldigini ham shiqarib beradi

// console.log(parseInt(c));         //    faxat butin son

// console.log(c.toFixed(2));        //    qoldiqni ekiga qisqartirish

// // typeof                         //    qanaqa qiymatligini korastadi

// // console.log(Math.round(c));

// console.log(Math.pow(4, 4));      //    darajaga ochirich

// console.log(Math.sqrt(25));       //    kvadrati bolish

// console.log(Math.cbrt(125));      //    cubi 
 
// console.log(Math.ceil(3.1));      //    tepaga yahlitlash

// console.log(Math.floor(3.9));     //    pastga yahlitlash

// console.log(Math.abs(-15));       //    modulda hisoblash

// console.log(Math.abs(15));

// console.log(Math.min(3, 6, 8, 2, 18, 34, 1));    // en kishigini olish

// console.log(Math.max(5, 69, 20, 11, 33, 91));    // en kattasin olish

// console.log(Math.random() *10);                  // tosodif holat

// let age = 25;
// let message = age > 24 ? `bolog'otga etgan` : `bolog'otga etmagan`;
// console.log(message);

// let username = "Ben"
// let displeyName = username ?? "Guest";

// console.log(displeyName);

// let stringData = "Future Developers developers developers developers";

// let result = stringData.replace(/Developers/gi, "Coder");
// console.log(result);

// console.log(stringData.toUpperCase());        // hammasi katta haripta 

// console.log(stringData.toLowerCase());        // hammasi kichik haripta 

// let nomberlist = [ 1, 2, 3, 4, 5, 6, 7];      // jub sonni aniqlash
// let even = nomberlist.filter((n) => n % 2 === 0);

// console.log(even);

// let studentsList = 
//    [{id:1, name: "Alex", age: 25, status: "student"},
//     {id:2, name: "Bob", age: 22, status: "student"},
//     {id:3, name: "Leo", age: 26, status: "teacher"},
//     {id:4, name: "Max", age: 21, status: "student"},
//     {id:5, name: "Ben", age: 25, status: "student"},
//     {id:6, name: "Sam", age: 24, status: "student"},
//     {id:7, name: "Don", age: 28, status: "teacher"},
//     {id:8, name: "Nick", age: 23, status: "student"},
//     {id:9, name: "Tom", age: 27, status: "teacher"},
//     {id:10, name: "Jack", age: 21, status: "student"},
//    ];

 
// console.log(studentsList.map((st) => st.name));
// console.log(studentsList.map((sts) => sts.status));
// console.log(studentsList.filter((st) => st.age === 25));
//console.log(studentsList.filter((as) => as.age >= 26 && as.status === "teacher"));

// let result = studentsList.find((id) => id.age === 27);
// console.log(result);

// let result = studentsList.find((id) => id.age === 25 && id.status === "student");
// console.log(result);

// let nomberlist = [1, 3, 4, 6, 8, 9];
// let result = nomberlist.reduce((acc,n) => acc + n, 0);
// console.log(result);

// let number = [1, 4, 6, 77, 89, 91, 95, 98];
// let result = number.some((n) => n = 91);
// console.log(result);

// let number = [1, 4, 6, 77, 89, 91, 95, 98];
// let result = number.some((n) => n > 99);
// console.log(result);

// let oddnumber = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// let result = oddnumber.every((n) => n % 2 === 0);
// console.log(result);

// const ads = [
//   { id: 1, title: "Barber Panthera", city: "Nukus", lang: "kaa", category: "barber", price: 30000, rating: 4.8, active: true, tags: ["kids", "mens"], views: 1200 },
//   { id: 2, title: "Avto Detailing Pro", city: "Nukus", lang: "ru", category: "auto", price: 150000, rating: 4.6, active: true, tags: ["polish"], views: 5300 },
//   { id: 3, title: "Coffee Esto", city: "Nukus", lang: "kaa", category: "cafe", price: 25000, rating: 4.2, active: false, tags: ["dessert"], views: 800 },
//   { id: 4, title: "Kinder Center", city: "Tashkent", lang: "ru", category: "edu", price: 90000, rating: 4.9, active: true, tags: ["kids"], views: 9100 },
//   { id: 5, title: "Shinomontaj 24/7", city: "Nukus", lang: "ru", category: "auto", price: 60000, rating: 4.1, active: true, tags: ["tire"], views: 3000 },
//   { id: 6, title: "Fit Coach Aisha", city: "Nukus", lang: "kaa", category: "fitness", price: 70000, rating: 4.7, active: true, tags: ["women"], views: 1500 },
//   { id: 7, title: "Elektrik Usta", city: "Nukus", lang: "ru", category: "service", price: 50000, rating: 3.9, active: true, tags: ["home"], views: 400 },
//   { id: 8, title: "Samat Barber", city: "Tashkent", lang: "ru", category: "barber", price: 35000, rating: 4.4, active: true, tags: ["mens"], views: 2100 },
// ];

// // ====== HELPERS ======
// function calcScore(ad) {
//    const score = ad.rating * 10 + ad.views / 1000;
//    return score;
//   // score = rating * 10 + views / 1000
//   // TODO: return score number
// }

// // ====== MAIN ======
// function getFeed({
//   city = "Nukus",
//   lang = "kaa",
//   category = "all",
//   maxPrice = 80000,
//   minRating = 4.3,
// } = {}) {

//    let result = ads.filter(ad => ad.active === true && ad.city === city);

//   if (category !== "all") {
//    result = result.filter(ad => ad.category === category);
//   }

//   result = result.filter(ad => ad.price <= maxPrice && ad.rating >= minRating);
  
//   const hasRequestedLang = result.some(ad => ad.lang === lang);
//   if (hasRequestedLang) {
//     result = result.filter(ad => ad.lang === lang);
//   } else {
//     result = result.filter(ad => ad.lang === "ru");
//   }


//   result = result.map(ad => {return{
//     id: ad.id,
//     title: ad.title,
//     price: ad.price,
//     lang: ad.lang,
//     category: ad.category,
//     score: calcScore(ad),
//   };
//   });

// result.sort( (a, b )=> b.score - a.score );
// return result.slice(0, 3);
// }

// console.log(getFeed({lanh: "en"}));


// // ====== BONUS ======
// function avgRating(list) {
//   // TODO: reduce average rating (if list empty -> 0)
// }

// function hasCategory(list, categoryName) {
//   // TODO: some()
// }

// // ====== TEST RUN ======
// const feed = getFeed({
//   city: "Nukus",
//   lang: "kaa",
//   category: "all",
//   maxPrice: 80000,
//   minRating: 4.3,
// });

// console.log("=== FEED (TOP 3) ===");
// console.log(feed);

// console.log("Avg rating:", avgRating(feed));
// console.log("Has auto category:", hasCategory(feed, "auto"));

// let data = {
//   name: "Alex",
//   age: 20,
//   lang: "Uzbek",
//   userid: 1,
//   id: 1,
//   title: "asdafgldfpgllf-oask9gvodvjxivj0ajfao -o j-9k 0lk[ ' 0o-faj0 apokf omg",
//   stats: "student",
// }

// let {name, age, lang, userid, id, title, stats,} = data;
// console.log(name, id);


// let numberlist = [10, 20, 30, 40, 50, 60, 70];

// let [a, b, c, d, e, f, g, s, n,] = numberlist;
// console.log(g);

// let err1 = [3, 4, 2, 1,];
// let err2 = [6, 8, 5, 7,];

// let result = [...err1, ...err2,];
// console.log(result.sort());

// let y = [ 1, 2, 3,];
// let x = [ 5, 4, 6,];

// let result = [...y, ...x];
// console.log(result.sort((a, b) => b - a));

// let m = [1, 2, 3, 4, 5];
// let n = [6, 7, 8, 9, 10];

// let result = [...m, ...n];
// console.log(result.filter((n) => n%2 ===0));

// let p = [12, 5, 8];
// let q = [20, 3, 15];

// let result = [...p, ...q];
// // console.log(result.sort((a,b) => a > b));             // ozim sheship korganim
// // console.log(result.sort(Math.max(n) => n.Math.max));   // ozim sheship korganim

//  let max = Math.max(...result);
//  let min = Math.min(...result);
//  console.log( max);
//  console.log( min);

// let user = {name: "Bekzat",age: 25,};
// // let copy = {...user, lang: "uzbek"};
// let copy = {...user, status: user.age > 25 ? "young" : "adult" };
// console.log(copy);

// let users = [
//   { name: "Bekzat", age: 25 },
//   { name: "Ali", age: 30 },
//   { name: "Dana", age: 18 }
// ];

// let copy = (users.map(user => ({...user,stats: user.age >= 25 ? "adult" : "young"})));
// console.log(copy);


// function countingNumber(...number) {
//   return number.reduce((acc, n) => acc+n, 0);
// }

// let result = countingNumber(3, 5, 2, 4, 7);
// console.log(result)


// function countingNumber(...number) {
// return number.filter(n => n%2 === 0).reduce((acc, n) => acc + n, 0);
// }
// let result = countingNumber(3, 5, 2, 4, 7);
// console.log(result);

// let salaries = [80000, 120000, 95000, 200000, 150000, 70000];
// function totalsalaries(...salaries) {
//   return salaries.filter(n => n >= 100000).reduce((acc, n) => acc + n, 0);
// }
// let result = totalsalaries(...salaries);
// console.log(result);

// let student = ["Bob", "Jon", "Kan"];
// console.log(result);
// let result =student.push("Alex");
// student.unshift("Mark");
// console.log(student);

// student.pop();
// student.shift();
// console.log(student);

// let user = {name: "Alex", age: 20, status: "student"};
// console.log(Object.keys(user));
// console.log(Object.values(user));
// console.log(Object.entries(user));

// for (let i = 0; i<=5; i++) {
//   console.log("number:", i)};

// let total = 0;

// for (let i = 1; i <= 6; i++) {
//     total = total + 1000000;
// }
// console.log(total);


// let = i = 1;

// while (i <= 5)  {
//     console.log(i);
//     i++
//     break;
// }

// et = i = 6;
// do {
//     console.log(i); i++
// } while (i <= 5);l

// let = fruits = ["alma", "orange", "banana", "kiwi"];

// for (let meva of fruits) {
//     console.log(meva);
// }

// let products = ["nan", "sut", "shai", "kant"];

// for (let tizim of products) {
//     console.log(tizim, "bar")
// }

// let garages = ["Box 1", "Box 2", "Box 3", "Box 4", "Box 5", "Box 6"];

// for (let garag of garages) {
//     console.log(garag, "bos emes");
// }

// let products = ["nan", "sut", "shai", "kant"];

// for (let tizim of products) {
//     if (tizim === "shai") {
//         console.log(tizim, "waqitinsha joq");
//     } else {
//         console.log(tizim, "bar");
//     }
// }

// let garages = ["Box 1", "Box 2", "Box 3", "Box 4", "Box 5", "Box 6"];

// for (let garag of garages) {
//     if (garag === "Box 3" || garag === "Box 5") {
//         console.log(garag, "bos 🟢");
//     } else {
//         console.log(garag, "bos emes 🔴");
//     }
// }

// let clients = ["Ali", "Bekzat", "Dana"];

// for (let client of clients) {
//     if (client === "Ali") {
//         console.log(client, "VIP klient ⭐");
//     } else {
//         console.log(client, "kadimgi klient");
//     }
// }

// let garages = [
//   { box: "Box 1", busy: true },
//   { box: "Box 2", busy: false },
//   { box: "Box 3", busy: true },
//   { box: "Box 4", busy: false },
//   { box: "Box 5", busy: true },
//   { box: "Box 6", busy: false },
// ];

// let bosgarages = garages.filter(garag => garag.busy === false);
// console.log("Bos garag", bosgarages);


// for (let garag of bosgarages) 
//     if (garag.box === "Box 2" || garag.box === "Box 6") {
//         console.log(garag, "vip garag")
//     } else {
//         console.log(garag.box, "bos")
//     }


// let clients = [
//   { name: "Ali", age: 30, active: true },
//   { name: "Bekzat", age: 17, active: true },
//   { name: "Dana", age: 25, active: false },
//   { name: "Ayan", age: 40, active: true },
//   { name: "Sultan", age: 65, active: true }
// ];

// let klent = clients.filter(client => client.active === true);

// for (let client of klent) {

//     if (client.age >= 18 && client.age <= 60) {

//         if (client.name === "Ali") {
//             console.log(client.name, "- iske jaraydi VIP ");
//         } else {
//             console.log(client.name, "- iske jaraydi ");
//         }

//     } else {
//         console.log(client.name, "- jaramaydi ");
//     }
// }

// let workers = [
//   { name: "Azamat", age: 28, available: true },
//   { name: "Bek", age: 16, available: true },
//   { name: "Dias", age: 35, available: false },
//   { name: "Nurlan", age: 58, available: true },
//   { name: "Timur", age: 62, available: true }
// ];

// function checkWorkers(workers) {

// let work = workers.filter(worker => worker.available === true)

// for ( let worker of work ) {
//     if (worker.age >= 18 && worker.age <= 60){
//         if (worker.name === "Azamat") 
//         {
//             console.log(worker.name, "-iske jaraydi VIP ⭐");
//         } else 
//             { 
//             console.log(worker.name, "-sike jaraydi 🟢 ");
//             } 
//          } else {
//             console.log(worker.name, "-iske jaramaydi 🔴 ");
//         }
//     }
// }
     
// checkWorkers(workers);    

// let students = [
//   { name: "Ali", score: 85, active: true },
//   { name: "Bek", score: 40, active: true },
//   { name: "Dana", score: 90, active: false },
//   { name: "Ayan", score: 70, active: true },
//   { name: "Sultan", score: 55, active: true }
// ];

// let student = students.filter(st => st.active === true)

// console.log(student.map(n =>({ name: n.name, status: n.score >= 60 ? "Otti" : "Otpedi"}) ));

// let result = student;
// console.log(result);


// let result = students
// .filter(student => student.active === true)
// .map(student => {
//     if (student.score >= 60) {
//         return `${student.name} - otti`;
//     } else {
//         return `${student.name} - otpedi`
//     }
// });
// console.log(result)


// let users = [
//   { name: "Ali", age: 25, balance: 120000 },
//   { name: "Bek", age: 17, balance: 50000 },
//   { name: "Dana", age: 30, balance: 200000 },
//   { name: "Nur", age: 40, balance: 90000 },
// ]

// let names = users

// .filter( user => user.age > 25 )
// .map(user => user.name)

// console.log(names)

// let result = users
// .filter( user => user.age > 25);

// let names = result.map(user => user.name)
// console.log(names);

// let result = users
// .filter( user => user.age > 18 );

// let names = result.map(user => user.name);
// console.log(names);

// let totalbalance = users 
// .filter(user => user.age > 18 && user.balance > 100000)
// .reduce((sum, user) => sum + user.balance, 0);
// console.log(totalbalance);

// let feed = [
//   "Barber Panthera",
//   "Fit Coach Aisha",
//   "Avto Detailing Pro"
// ];

// let result = feed.unshift("VIP Kinder Center");
// feed.pop()
// console.log(feed);

// let stories = [
//   "Story 1",
//   "Story 2",
//   "Story 3"
// ];

// let result = stories.shift();
// stories.push("Story 4");
// console.log(stories)

// let notifications = [
//   "Payment received",
//   "New message",
// ];

// let result = notifications.unshift("New comment");
// notifications.pop();
// console.log(notifications);

// let history = [];

// history.push("Typed title");
// history.push("Added images");
// history.push("Changed price");

// // undo
// history.pop();

// console.log(history);

// for (let i = 0; i < 10; i++) {
//   console.log("nomber:", i );
// }

// for (let i = 0; i < 20; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

// for (let i = 0; i < 20; i += 2) {
//     console.log(i)
// }

// for (let i = 20; i > 0; i--) {
//     if(i % 2 !== 0) {
//         console.log(i);
//     } 
// }

// for (let i = 50; i > 10; i -= 2) {
//     console.log(i)
// }

// for (let i = 1; i < 30; i += 2) {
//     console.log(i)
// }

// let i = 0 

// while (i < 10 ) {
//     console.log(i);
//     i++
// }

// for (let i = 0; i < 20; i++) {
//     if (i === 5) {
//         break;
//     }
//     console.log(i)
// }

// for (let i = 0; i < 20; i++) {
//     if (i === 3
//     ) {
//         continue
//     }
//     console.log(i)
// }