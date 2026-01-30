let employees = JSON.parse(localStorage.getItem("employees")) || [];
let form = document.getElementById("employeeForm");
let table = document.getElementById("employeeTable");

displayEmployees();

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let empId = document.getElementById("empId").value;
    let employee = {
        name: document.getElementById("name").value,
        department: document.getElementById("department").value,
        designation: document.getElementById("designation").value,
        salary: document.getElementById("salary").value,
        email: document.getElementById("email").value
    };

    if (empId === "") {
        employees.push(employee);
    } else {
        employees[empId] = employee;
        document.getElementById("empId").value = "";
    }

    localStorage.setItem("employees", JSON.stringify(employees));
    form.reset();
    displayEmployees();
});

function displayEmployees() {
    table.innerHTML = "";
    employees.forEach((emp, index) => {
        table.innerHTML += `
            <tr>
                <td>${emp.name}</td>
                <td>${emp.department}</td>
                <td>${emp.designation}</td>
                <td>${emp.salary}</td>
                <td>${emp.email}</td>
                <td>
                    <button class="action-btn edit" onclick="editEmployee(${index})">Edit</button>
                    <button class="action-btn delete" onclick="deleteEmployee(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function editEmployee(index) {
    let emp = employees[index];
    document.getElementById("name").value = emp.name;
    document.getElementById("department").value = emp.department;
    document.getElementById("designation").value = emp.designation;
    document.getElementById("salary").value = emp.salary;
    document.getElementById("email").value = emp.email;
    document.getElementById("empId").value = index;
}

function deleteEmployee(index) {
    if (confirm("Are you sure you want to delete?")) {
        employees.splice(index, 1);
        localStorage.setItem("employees", JSON.stringify(employees));
        displayEmployees();
    }
}