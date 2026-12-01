// A restaurant waitlist. What position is a given person at?
// (First name on the list = position 0.)
function findLastPosition(waitlist: string[], personName: string): number {
    let pos = -1;
  for (let i = 0; i < waitlist.length; i++) {
    if (waitlist[i] === personName) {
      pos = i;
    }
  }
  return pos;
}
let tonightsWaitlist = ["Priya", "Sam", "Jordan", "Sam", "Lee"];
console.log(findLastPosition(tonightsWaitlist, "Sam"));
console.log(findLastPosition(tonightsWaitlist, "Alex"));
