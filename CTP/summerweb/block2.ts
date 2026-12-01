// A bacteria colony doubles every hour. It starts with one cell.
let cellCount: number = 5;
for (let hour = 1; hour <= 4; hour++) {
  cellCount = cellCount * 3;
  console.log("Hour " + hour + ": " + cellCount + " cells");
}

let savings: number = 100;
let years: number = 0;

for (let i = 1; i <= 5; i++) {
    savings = savings * 1.10;
    console.log("Year " + i + ": $" + savings.toFixed(2)); 
    years = i;
}

while (savings < 200) {
    savings = savings * 1.10;
    years += 1;
}
console.log("Passes $200 in year " + years);
