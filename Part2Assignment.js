// Task 1: Student Information 

const studentName = "Parvathy";
let age = 23;
const courseName = "Software Testing & Playwright Automation";
let isEnrolled = true;
const subjects = ["JavaScript", "Testing", "Automation"];

console.log("Student Name:", studentName);
console.log("Age:", age);
console.log("Course Name:", courseName);
console.log("Currently Enrolled:", isEnrolled);
console.log("Subjects:", subjects);


// Task 2: Operators 

const javascriptMarks = 75;
const testingMarks = 80;
const automationMarks = 70;
const passMark = 40;

const totalMarks = javascriptMarks + testingMarks + automationMarks;
const averageMarks = totalMarks / 3;
const javascriptPass = javascriptMarks >= passMark;

console.log("JavaScript Marks:", javascriptMarks);
console.log("Total Marks:", totalMarks);
console.log("Average Marks:", averageMarks);
console.log("JavaScript Pass:", javascriptPass);

// Task 3: Employee Attendance Validation

const attendancePercentage = 85;
const minimumAttendance = 75;

if (attendancePercentage >= minimumAttendance) {
  console.log("Employee is eligible for the examination");
} else {
  console.log("Employee is not eligible for the examination");
}

// Task 4: switch 

const selectedBrowser = "Chrome"; 

console.log("Browser:", selectedBrowser);

switch (selectedBrowser) {
  case "Chrome":
    console.log("Running tests on Chrome");
    break;
  case "Firefox":
    console.log("Running tests on Firefox");
    break;
  case "Edge":
    console.log("Running tests on Edge");
    break;
  case "Safari":
    console.log("Running tests on Safari");
    break;
  default:
    console.log("Unsupported browser");
}

// Task 5: Loops, break & continue 


const tableNumber = 5;

for (let multiplier = 1; multiplier <= 10; multiplier++) {
  console.log(`${tableNumber} x ${multiplier} = ${tableNumber * multiplier}`);
}


for (let continueCount = 1; continueCount <= 5; continueCount++) {
  if (continueCount === 3) {
    continue; 
  }
  console.log("Number:", continueCount);
}

for (let breakCount = 1; breakCount <= 5; breakCount++) {
  if (breakCount === 3) {
    break; 
  }
  console.log("Number:", breakCount);
}


