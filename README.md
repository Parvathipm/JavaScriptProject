# JavaScriptProject# Part Assignment 3: JavaScript Functions, Arrays & Async JS

This repository has my work for Part Assignment 3. It covers three things: writing functions and using loops, working with arrays and array methods, and understanding how asynchronous JavaScript works. Each task is in its own file so it's easy to find and run.

**Name:** <Parvathi P M>
**GitHub repo:** <>

## What's in this repo

```
.
├── task1.js          # Functions, arrow functions & control flow
├── task2.js          # Arrays & array methods
├── task3.md          # Asynchronous JavaScript (theory)
├── task3.js          # Optional demo for Task 3
├── screenshots/
│   ├── task1.png     # Console output of Task 1
│   └── task2.png     # Console output of Task 2
└── README.md
```

## What each program does

### Task 1: Functions, Arrow Functions & Control Flow (`task1.js`)
This program checks whether a few learners have passed or failed a test.

- `calculateResult(marks)` is a regular function. It returns "Pass" if the marks are 50 or more, and "Fail" if they are below 50.
- `displayResult(name, result)` is an arrow function. It prints the learner's name along with their result, like `Anu - Pass`.
- The learners (Anu, Rahul, Meena and Arun) are stored in an array of objects.
- A `for...of` loop goes through the learners one by one, works out each result, and displays it.

### Task 2: Arrays & Array Methods (`task2.js`)
This program works with an array of students, each with a name, marks and a grade.

- `forEach()` prints the details of every student.
- `map()` builds a new array with only the students' names.
- `filter()` builds a new array with only the students who scored 80 or above.

### Task 3: Asynchronous JavaScript, Theory (`task3.md`)
A written explanation covering what asynchronous JavaScript is, callbacks, Promises and their three states (Pending, Fulfilled, Rejected), how `async`/`await` works, and one advantage of `async`/`await` over callbacks.

`task3.js` is a small optional demo of a callback, a Promise and async/await.

## How to run the programs

You'll need Node.js installed. You can download it from [nodejs.org](https://nodejs.org).

1. Clone the repository:
   ```bash
   git clone <your-repo-link>
   ```
2. Go into the project folder:
   ```bash
   cd <your-repo-folder-name>
   ```
3. Run Task 1:
   ```bash
   node task1.js
   ```
4. Run Task 2:
   ```bash
   node task2.js
   ```
5. (Optional) Run the Task 3 demo:
   ```bash
   node task3.js
   ```

Task 3 is mainly theory, so open `task3.md` to read it.

## What the output looks like

**Task 1**
```
Anu - Pass
Rahul - Fail
Meena - Pass
Arun - Fail
```

**Task 2**
```
All Students:
John - 85 - A
David - 72 - B
Peter - 90 - A+
Sarah - 65 - C

Student Names:
[ 'John', 'David', 'Peter', 'Sarah' ]

Students who scored 80 or above:
[
  { name: 'John', marks: 85, grade: 'A' },
  { name: 'Peter', marks: 90, grade: 'A+' }
]
```

## Screenshots

### Task 1 Output
![Task 1 Output](Output/Task-1_output.png)

### Task 2 Output
![Task 2 Output](Output/Task-2_output.png)

## Notes

- Both programs run without errors in Node.js.
- I made separate commits for each task so the history is easy to follow.