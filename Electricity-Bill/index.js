let units = 200;
let firstunits100 = 5;
let nextunit100 = 7;
let aboveunit200 = 10;

if (units <= 100) {
    console.log(units * firstunits100)
}
else if (units <= 200) {
    console.log(units * nextunit100)
}
else if (units > 200) {
    console.log(units * aboveunit200)
}
else {
    console.log("invalid input");
}


