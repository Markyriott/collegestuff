// The class voted on a pet. Tally the ballots.
let classPetVotes: string[] = ["cat", "dog", "cat", "bird", "cat", "dog"];
let voteCounts: { [animal: string]: number } = {"cat": 0, "dog": 0, "bird": 0, "fish": 0};
for (let i = 0; i < classPetVotes.length; i++) {
  let animalVotedFor = classPetVotes[i];
  if (voteCounts[animalVotedFor] === undefined) {
    voteCounts[animalVotedFor] = 0;
  }
  voteCounts[animalVotedFor] = voteCounts[animalVotedFor] + 1;
}
console.log(voteCounts["cat"]);
console.log(voteCounts["fish"]);

