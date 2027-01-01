import { version } from "react";

const events = [
  { title: "Launch", date: "2026-01-10" },
  { title: "Workshop", date: "2026-02-15" },
  { title: "Meeting", date: "2026-01-20" },
  { title: "Conference", date: "2027-01-05" },
  { title: "Training", date: "2027-03-12" },
];

// let result = events.reduce((acc, value, index) => {
//   {
//     return value.date.slice(0, 4) + value.title;
//   }
// });
// console.log(result);

// map counter = 0
const resul2 = events.reduce((acc, event) => {
  const [year, month] = event.date.split("-");
  console.log(year, month);
  if (!acc[year]) {
    acc[year] = {};
  }
  if (!acc[year][month]) {
    acc[year][month] = [];
  }
  acc[year][month].push(event.title);
  return acc;
}, {});

console.log(resul2);

// —————————————-
// output
// {
//   "2026": {
//     "01": ["Launch", "Meeting"],
//     "02": ["Workshop"]
//   },
//   "2027": {
//     "01": ["Conference"],
//     "03": ["Training"]
//   }
// }

// const x = { 1: 20 };

// let property = "name";

// console.log(x.property);

// console.log((x[property] = 10));
// console.log(x);
// console.log((x["first name"] = "Amr"));
// console.log(x);
// console.log(x[1]);
// console.log(x["2"]);

// get
// console.log(x.age);
// // create
// x.job = "AI Engineer";
// // delete
// delete x.job;
// // update
// x.age = 50;
// console.log(x);

// console.log(x["age"]);

// let arr = [5, 10, 15, 20, 25, 30, 35];
// // e1 = arr[0];
// // e2 = arr[1];
// // e3 = arr[2];

// const [e1, e2] = arr;

// console.log(e1);
// console.log(e2);
// console.log(e3);
// console.log(e6);
/* ================================================= */
// inputs
const words = ["apple", "angle", "ant", "banana", "boat", "cat", "car"];
// Reduce
// const reduceResult = words.reduce((acc, word) => {
//   const first = word[0];
//   const last = word[word.length - 1];
//   if (!acc[first]) {
//     acc[first] = {};
//   }
//   if (!acc[first][last]) {
//     acc[first][last] = [];
//   }

//   acc[first][last].push(word);
//   return acc;
// }, {});
// console.log(resul3);

// const acc = {};
// const forEachResult = words.forEach((word) => {
//   const first = word[0];
//   const last = word[word.length - 1];
//   if (!acc[first]) {
//     acc[first] = {};
//   }
//   if (!acc[first][last]) {
//     acc[first][last] = [];
//   }

//   acc[first][last].push(word);

// });
// console.log(forEachResult);

// const words = ["apple", "angle", "ant", "banana", "boat", "cat", "car"];
// const acc = {};

// const mapResult = words.map((word) => {
//   const first = word[0];
//   const last = word[word.length - 1];

//   if (!acc[first]) {
//     acc[first] = {};
//   }
//   if (!acc[first][last]) {
//     acc[first][last] = [];
//   }
//   // acc[first] ??= {};
//   // acc[first][last] ??= [];

//   acc[first][last].push(word);
//   console.log(acc);

//   return acc;
// });
// console.log(mapResult);

// console.log(JSON.stringify(mapResult, null, 1));

// outputs
// {
//   a: {
//     e: ["apple", "angle"],
//     t: ["ant"]
//   },
//   b: {
//     a: ["banana"],
//     t: ["boat"]
//   },
//   c: {
//     t: ["cat"],
//     r: ["car"]
//   }
// }

//=========================================
const paths = [
  { path: "user.profile.name", value: "Ahmed" },
  { path: "user.profile.age", value: 25 },
  { path: "user.settings.theme", value: "dark" },
  { path: "app.version", value: "1.0.0" },
];

// output;
// {
//   user: {
//     profile: {
//       name: "Ahmed";
//       age: 25;
//     }
//     settings: {
//       theme: "dark";
//     }
//   }
//   app: {
//     version: "1.0.0";
//   }
// }

const defaultSettings = {
  theme: "light",
  language: "en",
  notifications: true,
  fontSize: 14,
};

const userSettings = [
  { key: "theme", value: "dark" },
  { key: "fontSize", value: 18 },
  { key: "langauge", value: "ar" },
];

// output;
// {
//   theme: "dark";
//   language: "ar";
//   notifications: true;
//   fontSize: 18;
// }

// input
// Tress Travarsal ==> reduce - Recusrion
const categories = [
  {
    id: 1,
    name: "Electronics",
    children: [
      {
        id: 2,
        name: "Computers",
        children: [{ id: 3, name: "Laptops", children: [] }],
      },
    ],
  },
  {
    id: 4,
    name: "clothing",
    children: [
      {
        id: 5,
        name: "shoes",
        children: [],
      },
    ],
  },
];

// Output

[
  { id: 1, name: "Electronics", parentId: null },
  { id: 2, name: "Computers", parentId: 1 },
  { id: 3, name: "Laptops", parentId: 2 },
  { id: 4, name: "clothing", parentId: null },
  { id: 5, name: "shoes", parentId: 4 },
];
