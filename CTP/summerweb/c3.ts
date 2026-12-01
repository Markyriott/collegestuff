let catalog: number[] = [];

for (let i = 1; i <= 1000000; i++){
    catalog.push(i);
}

let left: number = 0;
let right: number = catalog.length - 1;
let target: number = 837201;
let checks: number = 0;
while (left <= right) {
    let middle: number = Math.floor((left + right) / 2);
    console.log("Checking " + catalog[middle] + " on check #" + ++checks);
    if (catalog[middle] === target) {
        console.log("Found " + catalog[middle] + " on check #" + checks);
        break;
    }
    else if (catalog[middle] < target){
        left = middle + 1;
    }
    else if (catalog[middle] > target){
        right = middle - 1;
    }
}
