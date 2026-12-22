let marks = 77;

if (marks >= 90 && marks <= 100) {
    console.log("Grade A");
}
else if (marks >= 75 && marks <= 89) {
    console.log("Grade B");
}
else if (marks >= 60 && marks <= 74) {
    console.log("Grade C");
}
else if (marks >= 35 && marks <= 59) {
    console.log("Grade D");
}
else if (marks < 35 && marks >= 0) {
    console.log("Fail");
}
else {
    console.log("Invalid Marks");
}