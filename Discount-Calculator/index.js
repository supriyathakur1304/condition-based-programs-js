let amount = 4000;
let discount;
let pay;

if (amount >= 5000) {
    pay = amount * 20 / 100;
    console.log(pay)
}
else if (amount >= 2000) {
    pay = amount * 10 / 100;
    console.log(pay);
}
else if (amount < 2000) {
    console.log("no discount")
}
else {
    console.log("invalid input")
}