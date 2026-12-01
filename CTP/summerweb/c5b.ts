let seen: { [num: number]: number } = {};
let longest: number = 0;
let length: number = 0;

for (i = 1; i < 10000000; i++){
    let n: number = i;
    let steps: number = 0;

    while (n !== 1) {
        if (n in seen){
            steps = steps + seen[n];
            break;
        }
        if (n % 2 === 0) {
            n = n / 2;
        } else {
            n = 3 * n + 1;
        }
        steps = steps + 1;
    }

    if (!(i in seen) && i < 10000000){
        seen[i] = steps; 
    }

    if (steps > length){
        length = steps;
        longest = i;
    }
}

console.log("Longest chain under 1000: start at " + longest + " (" + length + " steps)");

