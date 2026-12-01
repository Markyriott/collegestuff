// A price catalog sorted low to high. Find the $16 item by always
// checking the middle of the remaining range.
let sortedPrices: number[] = [2, 5, 8, 12, 16, 23, 38];
let targetPrice: number = 6;
let lowIndex: number = 0;
let highIndex: number = sortedPrices.length - 1;
let foundIt: boolean = false;
while (lowIndex <= highIndex) {
  let middleIndex = Math.floor((lowIndex + highIndex) / 2);
  console.log("checking $" + sortedPrices[middleIndex]);
  if (sortedPrices[middleIndex] === targetPrice) {
    console.log("found at position " + middleIndex);
    foundIt = true;
    break;
  } else if (sortedPrices[middleIndex] < targetPrice) {
    lowIndex = middleIndex + 1;
  } else {
    highIndex = middleIndex - 1;
  }
}

if (!foundIt) console.log("not in catalog");
