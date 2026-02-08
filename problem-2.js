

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

console.log(validOtp("ph-10985"));  
console.log(validOtp("ph-1234"));   
console.log(validOtp("abc-12345"));
console.log(validOtp(["ph-10985"]))
console.log(validOtp(12345678));    
console.log(validOtp("12345678"));    