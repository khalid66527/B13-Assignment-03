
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
console.log(newPrice(1500, 20));
console.log(newPrice('5454', 15));
console.log(newPrice(1200, 7));
console.log(newPrice("1000", 10));
console.log(newPrice(2000, 17.17)); 
console.log(newPrice(500, "5"))