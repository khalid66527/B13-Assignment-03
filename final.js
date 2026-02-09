

function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== "number" || typeof discount !== "number") {
        return "Invalid"
    }
    if( discount < 0 || discount > 100){
        return "Invalid"
    }
    const discountPrice = (currentPrice * discount) / 100
    const totalPrice = currentPrice - discountPrice

    return totalPrice.toFixed(3);
}
 
function validOtp(otp) {
    const otpIsString = typeof otp !== 'string';
    if (otpIsString) {
        return "Invalid";
    }
    const length = otp.length === 8;
    const startsWith = otp.startsWith("ph-");
    if (length && startsWith) {
        return true;
    } else {
        return false;
    }
}
 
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

function gonoVote(array) {
    if (!Array.isArray(array)) {
        return "Invalid";
    }
    let ha = 0;
    let na = 0;
    for (const arr of array){
        if(arr === 'ha'){ha ++}
        if(arr==='na'){na ++}
    }
    if( ha > na ){
        return true;
    }
    else if ( na === ha ){
        return "equal";
    }
    else{return false;}
}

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
    }
}


