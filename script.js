/** @format */

let employees = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  let developers = employees.filter(emp=>emp.profession==="developer");
  developers.map(emp=>console.log(emp));
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  let developers=employees.filter(emp=>emp.profession==="developer");
  developers.forEach(emp=>console.log(emp));
}

function addData() {
  //Write your code here, just console.log
  let newEmployee={
  id:4,
  name:"susan",
  age:20,
  profession:"intern"
  };
  employees.push(newEmployee);
  console.log(employees);
}

function removeAdmin() {
  //Write your code here, just console.log
  employees=employees.filter(emp=>emp.profession!=="admin");
  console.log(employees);
}

function concatenateArray() {
  //Write your code here, just console.log
  let newEmployee=[
  {id:5,name:"alex",age:22,profession:"developer"},
  {id:6,name:"maria",age:23,profession:"designer"},
  {id:7,name:"david",age:21,profession:"manager"}
  ];
  let combinedArray=employees.concat(newEmployee);
  console.log(combinedArray);
}
