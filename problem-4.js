/*function signature/sample */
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
console.log(gonoVote(["ha","na","ha","ha"])); // true
console.log(gonoVote(["ha","na","ha","na","ha"])); // equal
console.log(gonoVote(["na","na","ha"]));      // false
console.log(gonoVote(["ha","ha"]));           // true
console.log(gonoVote(["na","na","na"])); 
