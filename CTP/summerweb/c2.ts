let arr: number[] = [31, 7, 56, 24, 48];
let lead: number = 0;
let runnerup: number = 0;

for(let i = 0; i < arr.length; i++) {
    if (arr[i] > lead){
        runnerup = lead;
        lead = arr[i];
    }
}

console.log("Winner is: " + lead + ", Runner up is: " + runnerup);
