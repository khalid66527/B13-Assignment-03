/*function signature/sample */
function finalScore (omr) {
    const right = omr.right;
    const wrong = omr.wrong;
    const skip = omr.skip;

    const totalmarks = right + wrong + skip;
    if (totalmarks !== 100) {
        return "Invalid";
    }
    const score = right * 1 + wrong * -0.5 + skip * 0;
    return Math.round(score);
}

console.log(finalScore({"right":67,"wrong":23,"skip":10}));// 56
console.log(finalScore({"right":80,"wrong":25,"skip":0}));  // Invalid
console.log(finalScore({"right":60,"wrong":10,"skip":40})); // 45
console.log(finalScore({"right":30,"wrong":30,"skip":40})); // 15
console.log(finalScore("!@#"));                               // Invalid
console.log(finalScore(["Raj"]));     



