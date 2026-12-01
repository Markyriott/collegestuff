let votes: string[] = ["cat","dog","cat","bird","cat","dog","cat","dog","bird","cat"];
let voteCounts: {[animal: string]: number} = {"cat": 0, "dog": 0, "bird": 0};
let leader: string = "cat";
for (let i = 0; i < votes.length; i++){
    voteCounts[votes[i]] = voteCounts[votes[i]] + 1;
    if (voteCounts[leader] < voteCounts[votes[i]]){
        leader = votes[i];
    }
}

console.log("Winner is " + leader);
