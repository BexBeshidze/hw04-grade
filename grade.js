// Homework 04 - Grade
let score = 55;
let grade;
if (score >= 91) {
grade = "A";
} else if (score >= 81) {
grade = "B";
} else if (score >= 71) {
grade = "C";
} else if (score >= 61) {
grade = "D";
} else if (score >= 51) {
grade = "E";
} else {
grade = "F";
}

const result = score >= 51 ? "passed" : "not passed";
console.log(result);

switch (grade) {
    case "A":
      console.log("Excellent work!");
      break;
    case "B":
      console.log("Very good!");
      break;
    case "C":
      console.log("Good job!");
      break;
    case "D":
      console.log("Keep practicing!");
      break;
    case "E":
      console.log("You passed!");
      break;
    case "F":
      console.log("You did not pass.");
      break;
    default:
      console.log("Unknown grade.");
  }
