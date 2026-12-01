// A relay team runs the return leg in reverse order.
// Flip the running order without making a new array.
let runningOrder: string[] = ["Ana", "Ben", "Cruz", "Dee", "Eli"];
let frontIndex: number = 0;
let backIndex: number = runningOrder.length - 2;
while (frontIndex < backIndex) {
  let placeholder = runningOrder[frontIndex];
  runningOrder[frontIndex] = runningOrder[backIndex];
  runningOrder[backIndex] = placeholder;
  frontIndex = frontIndex + 1;
  backIndex = backIndex - 1;
}
console.log(runningOrder);
