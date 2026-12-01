// Two truths and a lie — introduce yourself in TypeScript.
// Replace the three statements with your own: two true, one false.
// Then encode WHICH ONE is the lie in the math on the last line.
// Running the program won't reveal it — only READING the code will.
// That's the game. Change the math so it points at your lie.
let statement1: string = "I have climbed mount everest";
let statement2: string = "I wear glasses";
let statement3: string = "I speak english";
console.log("Two truths and a lie:");
console.log("1. " + statement1);
console.log("2. " + statement2);
console.log("3. " + statement3);
let theLie: number = (4 * 5 + 2) % 3;
