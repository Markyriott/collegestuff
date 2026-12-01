function isPalindrome(word: string): boolean{
    let left: number = 0;
    let right: number = word.length - 1;
    while (left != right) {
        if (word[left] = word[right]){
            left++;
            right--;
        }
        else{
            return false;
        }
    }
    return true;
}

console.log(isPalindrome("racecar"));
console.log(isPalindrome("auto"));
