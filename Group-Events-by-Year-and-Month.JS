const events = [
  { title: "Launch", date: "2026-01-10" },
  { title: "Workshop", date: "2026-02-15" },
   { title: "Meeting", date: "2026-01-20" },
  { title: "Conference", date: "2027-01-05" },
  { title: "Training", date: "2027-03-12" }
];

let result = events.reduce((acc, value, index) => {
   {
    return value.date.slice(0, 4) + value.title;
  }
});
console.log(result);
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
// المطلوب قسم الاحداق حسب السنه وداخل كل سنه قسمها حسب الشهر