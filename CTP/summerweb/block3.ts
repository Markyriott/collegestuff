// A knockout tournament: each round, half the players are eliminated
// (odd player out sits the round). How many rounds until a winner?
let playersLeft: number = 1000;
let roundsPlayed: number = 0;
while (playersLeft > 1) {
  playersLeft = Math.floor(playersLeft / 2);
  roundsPlayed = roundsPlayed + 1;
}
console.log("Players left: " + playersLeft);
console.log("Rounds played: " + roundsPlayed);
