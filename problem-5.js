function analyzeText(str) {
    if (typeof str !== "string" || str.trim() === "") {
        return "Invalid";
    }
    const words = str.split(" ");
    let longwords = "";
    for (let word of words) {
        if (word.length > longwords.length) {
            longwords = word;
        }
    }
    const token = str.split(" ").join("").length;
    return {
        longwords: longwords,
        token: token
    };
}

console.log(analyzeText("Hello world"));
console.log(analyzeText("Keep coding keep shining"));
console.log(analyzeText("I am a little honest person"));
console.log(analyzeText(12345));
console.log(analyzeText("Programming is fun"));
console.log(analyzeText("A quick brown fox"));
console.log(analyzeText(["ioadf",'asdf','adf']));
