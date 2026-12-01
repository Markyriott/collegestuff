// An unsolved problem in mathematics, in 12 lines of code.
// Rule: even numbers get halved; odd numbers become 3n + 1.
// Every starting number ever tried eventually reaches 1 —
// but nobody has been able to prove it always does.
let n: number = 97;
let steps: number = 0;
while (n !== 1) {
  if (n % 2 === 0) {
    n = n / 2;
  } else {
    n = 3 * n + 1;
  }
  steps = steps + 1;
}
console.log("Reached 1 in " + steps + " steps");
