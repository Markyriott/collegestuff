let longest = 0;
let length = 0;
for (i = 999; i > 0; i--){
    let n: number = i;
    let steps: number = 0;
    while (n !== 1) {
        if (n % 2 === 0) {
            n = n / 2;
        } else {
            n = 3 * n + 1;
        }
        steps = steps + 1;
    }
    if (steps > length){
        length = steps;
        longest = i;
    }
}
console.log("Longest chain under 1000: start at " + longest + " (" + length + " steps)");

