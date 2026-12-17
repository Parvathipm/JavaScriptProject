// Task 1: Functions, Arrow Functions & Control Flow

// Regular function: returns "Pass" or "Fail" based on marks

function calculateResult(marks) {
  if (marks >= 50) {
    return "Pass";
  } else {
    return "Fail";
  }
}

// Arrow function: displays learner name and result

const displayResult = (name, result) => {
  console.log(`${name} - ${result}`);
};

// Learner data

const learners = [
  { name: "Anu", marks: 75 },
  { name: "Rahul", marks: 42 },
  { name: "Meena", marks: 68 },
  { name: "Arun", marks: 35 }
];

// Process each learner using a for loop

for (const learner of learners) {
  const result = calculateResult(learner.marks);
  displayResult(learner.name, result);
}

// Task 2: Arrays & Array Methods

let students = [
  { name: "John", marks: 85, grade: "A" },
  { name: "David", marks: 72, grade: "B" },
  { name: "Peter", marks: 90, grade: "A+" },
  { name: "Sarah", marks: 65, grade: "C" }
];

// 1. forEach() print details of every student

console.log("All Students:");
students.forEach(function (student) {
  console.log(`${student.name} - ${student.marks} - ${student.grade}`);
});

// 2. map() new array containing only the names

const studentNames = students.map(student => student.name);
console.log("\nStudent Names:");
console.log(studentNames);

// 3. filter() students who scored 80 or above
const topStudents = students.filter(student => student.marks >= 80);
console.log("\nStudents who scored 80 or above:");
console.log(topStudents);


// Task 3: Asynchronous JavaScript

function fetchData(callback) {
  setTimeout(() => {
    callback("Data received");
  }, 2000);
}

fetchData((result) => console.log(result)); 

const myPromise = new Promise((resolve, reject) => {
  let success = true;
  if (success) resolve("Task completed");
  else reject("Task failed");
});

myPromise
  .then(result => console.log(result))
  .catch(error => console.log(error));

  async function getData() {
  try {
    const result = await myPromise;
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}
getData();