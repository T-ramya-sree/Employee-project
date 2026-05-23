// Array
let employees = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" }
];

// 1. Print developers using map()
function PrintDeveloperbyMap() {
  employees.map((employee) => {
    if (employee.profession === "developer") {
      console.log(employee);
    }
  });
}

// 2. Print developers using forEach()
function PrintDeveloperbyForEach() {
  employees.forEach((employee) => {
    if (employee.profession === "developer") {
      console.log(employee);
    }
  });
}

// 3. Add new employee
function addData() {
  employees.push({
    id: 4,
    name: "susan",
    age: "20",
    profession: "intern"
  });

  console.log(employees);
}

// 4. Remove admin
function removeAdmin() {
  let updatedEmployees = employees.filter(
    (employee) => employee.profession !== "admin"
  );

  console.log(updatedEmployees);
}

// 5. Concatenate arrays
function ConcatenateArray() {

  let newEmployees = [
    { id: 5, name: "mike", age: "22", profession: "tester" },
    { id: 6, name: "emma", age: "21", profession: "designer" },
    { id: 7, name: "alex", age: "23", profession: "manager" }
  ];

  let combinedArray = employees.concat(newEmployees);

  console.log(combinedArray);
}

// Function Calls
PrintDeveloperbyMap();
PrintDeveloperbyForEach();
addData();
removeAdmin();
ConcatenateArray();