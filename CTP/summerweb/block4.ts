// A vine's new growth each week equals the total of the previous
// two weeks' growth. Week 0 grew 0 cm, week 1 grew 1 cm.
let lastWeekGrowth: number = 0;
let thisWeekGrowth: number = 1;
for (let week = 1; week <= 5; week++) {
  let nextWeekGrowth = lastWeekGrowth + thisWeekGrowth;
  lastWeekGrowth = thisWeekGrowth;
  thisWeekGrowth = nextWeekGrowth;
  console.log("Week " + week + ": " + thisWeekGrowth + " cm");
}
