// Primitive Data Types

let name="Parvathy"; //string
console.log(name);
let age=23; //int
console.log(age);
let isstudent=true; //boolean
console.log(isstudent);
let city; // Undefined variable declared but value not assigned
console.log(city);
let salary=null; //null
console.log(salary);
let adhaarnum=234545454545454;  //bigint
console.log(adhaarnum);
let id=Symbol("employeeID");  //symbol
console.log(id);


// Non-Primitive 
//Object

let employee={            //Object: data stored as key-value pairs
    name:"Anu",
    age:25,
    role:"software tester"
};
console.log(employee)

//Array

let skills=["javascript","api","manual","AI"];
console.log(skills);

//Function: If a block of code needed repeatedly
//eg: If a feature login test case has to be executed repeatedly 
// So function can be called, code duplication reduced

function Greet(){
    console.log("hello Javascript!")   // Wherever Hello Javascript! has to be executed, just call the function Greet, so block of code will be executed.
}
Greet();   // This is how we call a function

