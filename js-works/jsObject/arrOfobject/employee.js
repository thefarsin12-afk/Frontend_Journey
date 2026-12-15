var employee = [

    {"id":1,"name":"alex","job":"Full stack developer","salary":45000,"location":"kochi"},
    {"id":2,"name":"jhon","job":"Game Developer","salary":50000,"location":"kollam"},
    {"id":3,"name":"febin","job":"Data Analys","salary":35000,"location":"Goa"},
    {"id":4,"name":"Bosco","job":"Frontend Developer","salary":30000,"location":"Delhi"},
]

// all employee
var allEmployee = employee.map(o=>o.name)
console.log(allEmployee);

//employee salary
var employeeSalary = employee.map(o=>o.salary)
console.log(employeeSalary);

//employee with job
var allEmployeeWithJob = employee.filter(o=>o.name && o.job)
console.log(allEmployeeWithJob);

// emloyee and salary
var employeeSalaryFillter = employee.filter(o=>o.salary>40000 && o.name)
console.log(employeeSalaryFillter);

// employee salary  based desending
employee.sort((o1,o2)=>o2.salary-o1.salary)
console.log(employee);

// employee name length based assending
employee.sort((o1,o2)=>o1.name.length-o2.name.length)
console.log(employee);
