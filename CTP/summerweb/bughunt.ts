// BUG HUNT: this receipt has exactly three bugs.
// One the editor catches (red squiggle). One only careful
// reading catches. One only comparing the output catches.
// Fix all three so the output is exactly:
//   Tickets: 3
//   Total: $36
//   With student discount: $27
let ticketPrice: number = 12;
let ticketCount: number = 3;
let totalCost: number = ticketPrice * ticketCount;
console.log("Tickets: " + ticketCount);
console.log("Total: $" + totalCost);
let discountedCost: number = totalCost * 0.75;
console.log("With student discount: " + discountedCost);
