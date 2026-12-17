// =================================
// DATATECH JAVASCRIPT
// =================================

// Home Page Year
const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Dashboard Year
const dashboardYear = document.getElementById("dashboardYear");

if (dashboardYear) {
    dashboardYear.textContent = new Date().getFullYear();
}


// =================================
// STUDENT SEARCH FUNCTION
// =================================

const studentSearch = document.getElementById("studentSearch");

if (studentSearch) {

    studentSearch.addEventListener("input", function() {

        const searchValue = this.value.toLowerCase();

        const rows = document.querySelectorAll(
            "#studentTableBody tr"
        );

        let visibleCount = 0;

        rows.forEach(function(row) {

            const studentData = row.textContent.toLowerCase();

            if (studentData.includes(searchValue)) {
                row.style.display = "";
                visibleCount++;
            } else {
                row.style.display = "none";
            }

        });

        const noStudents = document.getElementById("noStudents");

        if (noStudents) {
            noStudents.classList.toggle(
                "d-none",
                visibleCount !== 0
            );
        }

    });

}


// =================================
// ADD STUDENT FUNCTION
// =================================

const addStudentForm = document.getElementById("addStudentForm");

if (addStudentForm) {

    addStudentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("newStudentName").value.trim();
        const email = document.getElementById("newStudentEmail").value.trim();
        const course = document.getElementById("newStudentCourse").value;

        if (!name || !email || !course) {
            alert("Please fill all fields!");
            return;
        }

        const tableBody = document.getElementById("studentTableBody");

        const newRow = document.createElement("tr");

        const studentID = 105 + tableBody.rows.length - 4;

        newRow.innerHTML = `
            <td>${studentID}</td>
            <td></td>
            <td></td>
            <td></td>
            <td>
                <span class="badge bg-success">Active</span>
            </td>
            <td>
                <button class="btn btn-sm btn-outline-primary">
                    View
                </button>
            </td>
        `;

        // Insert user data safely
        newRow.cells[1].textContent = name;
        newRow.cells[2].textContent = email;
        newRow.cells[3].textContent = course;

        tableBody.appendChild(newRow);

        // Update student counter
        const totalStudents = document.getElementById("totalStudents");

        if (totalStudents) {
            totalStudents.textContent =
                Number(totalStudents.textContent) + 1;
        }

        // Reset Form
        addStudentForm.reset();

        // Close Modal
        const modalElement = document.getElementById("addStudentModal");
        const modalInstance = bootstrap.Modal.getInstance(modalElement);

        if (modalInstance) {
            modalInstance.hide();
        }

        alert("Student Added Successfully!");

    });

}

console.log("DataTech Dashboard Loaded Successfully!");
// ==========================================
// DATATECH STUDENT MANAGEMENT JAVASCRIPT
// ==========================================

// Check whether Student Management page is open

const manageStudentTable = document.getElementById("manageStudentTable");

if (manageStudentTable) {

    // Sample Student Records
    let students = [
        {
            id: 101,
            name: "Rahul Kumar",
            email: "rahul@gmail.com",
            phone: "9876543210",
            course: "BCA",
            status: "Active"
        },
        {
            id: 102,
            name: "Amit Sharma",
            email: "amit@gmail.com",
            phone: "9876543211",
            course: "B.Tech",
            status: "Active"
        },
        {
            id: 103,
            name: "Priya Singh",
            email: "priya@gmail.com",
            phone: "9876543212",
            course: "MCA",
            status: "Pending"
        },
        {
            id: 104,
            name: "Rohit Verma",
            email: "rohit@gmail.com",
            phone: "9876543213",
            course: "BBA",
            status: "Active"
        }
    ];

    let nextStudentId = 105;

    // HTML Elements
    const studentForm = document.getElementById("manageStudentForm");
    const searchInput = document.getElementById("manageStudentSearch");
    const statusFilter = document.getElementById("studentStatusFilter");

    const studentModalElement = document.getElementById("studentModal");
    const studentModal = new bootstrap.Modal(studentModalElement);

    const studentModalTitle = document.getElementById("studentModalTitle");

    const nameInput = document.getElementById("manageName");
    const emailInput = document.getElementById("manageEmail");
    const phoneInput = document.getElementById("managePhone");
    const courseInput = document.getElementById("manageCourse");
    const statusInput = document.getElementById("manageStatus");
    const editStudentId = document.getElementById("editStudentId");

    const addStudentButton = document.getElementById("addStudentButton");

    const emptyMessage = document.getElementById("emptyStudentMessage");


    // Update Statistics
    function updateStudentStatistics() {

        document.getElementById("studentTotal").textContent =
            students.length;

        document.getElementById("activeTotal").textContent =
            students.filter(student => student.status === "Active").length;

        document.getElementById("pendingTotal").textContent =
            students.filter(student => student.status === "Pending").length;
    }


    // Show Student Records
    function displayStudents() {

        manageStudentTable.replaceChildren();

        const searchValue = searchInput.value.toLowerCase().trim();
        const filterValue = statusFilter.value.toLowerCase();

        const filteredStudents = students.filter(student => {

            const studentText = (
                student.name + " " +
                student.email + " " +
                student.phone + " " +
                student.course
            ).toLowerCase();

            const matchesSearch = studentText.includes(searchValue);

            const matchesStatus =
                filterValue === "all" ||
                student.status.toLowerCase() === filterValue;

            return matchesSearch && matchesStatus;
        });


        filteredStudents.forEach(student => {

            const row = document.createElement("tr");

            // Create normal text cells safely
            [
                student.id,
                student.name,
                student.email,
                student.phone,
                student.course
            ].forEach(value => {

                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);

            });


            // Status Cell
            const statusCell = document.createElement("td");

            const statusBadge = document.createElement("span");

            statusBadge.className =
                student.status === "Active"
                    ? "badge bg-success"
                    : "badge bg-warning text-dark";

            statusBadge.textContent = student.status;

            statusCell.appendChild(statusBadge);
            row.appendChild(statusCell);


            // Action Cell
            const actionCell = document.createElement("td");

            // View Button
            const viewButton = document.createElement("button");

            viewButton.className = "btn btn-sm btn-outline-info me-1";
            viewButton.textContent = "View";
            viewButton.dataset.action = "view";
            viewButton.dataset.id = student.id;

            // Edit Button
            const editButton = document.createElement("button");

            editButton.className = "btn btn-sm btn-outline-primary me-1";
            editButton.textContent = "Edit";
            editButton.dataset.action = "edit";
            editButton.dataset.id = student.id;

            // Delete Button
            const deleteButton = document.createElement("button");

            deleteButton.className = "btn btn-sm btn-outline-danger";
            deleteButton.textContent = "Delete";
            deleteButton.dataset.action = "delete";
            deleteButton.dataset.id = student.id;

            actionCell.append(
                viewButton,
                editButton,
                deleteButton
            );

            row.appendChild(actionCell);

            manageStudentTable.appendChild(row);

        });


        // Show Empty Message
        emptyMessage.classList.toggle(
            "d-none",
            filteredStudents.length !== 0
        );

        updateStudentStatistics();
    }


    // Reset Form
    function resetStudentForm() {

        studentForm.reset();

        editStudentId.value = "";

        studentModalTitle.textContent = "Add New Student";

        document.getElementById("saveStudentButton").textContent =
            "Save Student";
    }


    // Add New Student Button
    addStudentButton.addEventListener("click", function() {

        resetStudentForm();

    });


    // Add or Update Student
    studentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const course = courseInput.value;
        const status = statusInput.value;

        if (!name || !email || !phone || !course) {
            alert("Please fill all fields!");
            return;
        }

        const editingId = Number(editStudentId.value);

        // Update Existing Student
        if (editingId) {

            const student = students.find(s => s.id === editingId);

            if (student) {

                student.name = name;
                student.email = email;
                student.phone = phone;
                student.course = course;
                student.status = status;

                alert("Student Updated Successfully!");

            }

        }

        // Add New Student
        else {

            const newStudent = {
                id: nextStudentId++,
                name: name,
                email: email,
                phone: phone,
                course: course,
                status: status
            };

            students.push(newStudent);

            alert("Student Added Successfully!");

        }

        resetStudentForm();

        displayStudents();

        studentModal.hide();

    });


    // View, Edit and Delete Buttons
    manageStudentTable.addEventListener("click", function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        const action = button.dataset.action;
        const studentId = Number(button.dataset.id);

        const student = students.find(s => s.id === studentId);

        if (!student) return;


        // View Student
        if (action === "view") {

            alert(
                "Student Details\n\n" +
                "ID: " + student.id + "\n" +
                "Name: " + student.name + "\n" +
                "Email: " + student.email + "\n" +
                "Phone: " + student.phone + "\n" +
                "Course: " + student.course + "\n" +
                "Status: " + student.status
            );

        }


        // Edit Student
        if (action === "edit") {

            editStudentId.value = student.id;

            nameInput.value = student.name;
            emailInput.value = student.email;
            phoneInput.value = student.phone;
            courseInput.value = student.course;
            statusInput.value = student.status;

            studentModalTitle.textContent = "Edit Student";

            document.getElementById("saveStudentButton").textContent =
                "Update Student";

            studentModal.show();

        }


        // Delete Student
        if (action === "delete") {

            const confirmDelete = confirm(
                "Are you sure you want to delete " +
                student.name + "?"
            );

            if (confirmDelete) {

                students = students.filter(
                    s => s.id !== studentId
                );

                displayStudents();

                alert("Student Deleted Successfully!");

            }

        }

    });


    // Search Student
    searchInput.addEventListener("input", displayStudents);


    // Filter by Status
    statusFilter.addEventListener("change", displayStudents);


    // Current Year
    document.getElementById("manageYear").textContent =
        new Date().getFullYear();


    // Initial Display
    displayStudents();

    console.log("Student Management System Loaded Successfully!");

}
// ==========================================
// DATATECH EMPLOYEE MANAGEMENT JAVASCRIPT
// ==========================================

const employeeTable = document.getElementById("employeeTable");

if (employeeTable) {

    // Sample Employee Records

    let employees = [
        {
            id: 201,
            name: "Vikash Kumar",
            email: "vikash@gmail.com",
            phone: "9876543210",
            department: "IT",
            salary: 25000,
            status: "Active"
        },
        {
            id: 202,
            name: "Rahul Sharma",
            email: "rahul@gmail.com",
            phone: "9876543211",
            department: "HR",
            salary: 22000,
            status: "Active"
        },
        {
            id: 203,
            name: "Priya Singh",
            email: "priya@gmail.com",
            phone: "9876543212",
            department: "Finance",
            salary: 28000,
            status: "Inactive"
        },
        {
            id: 204,
            name: "Amit Verma",
            email: "amit@gmail.com",
            phone: "9876543213",
            department: "Marketing",
            salary: 20000,
            status: "Active"
        }
    ];

    let nextEmployeeId = 205;


    // HTML Elements

    const employeeForm = document.getElementById("employeeForm");

    const employeeSearch = document.getElementById("employeeSearch");

    const departmentFilter = document.getElementById("departmentFilter");

    const employeeStatusFilter =
        document.getElementById("employeeStatusFilter");

    const employeeModalElement =
        document.getElementById("employeeModal");

    const employeeModal =
        new bootstrap.Modal(employeeModalElement);

    const employeeModalTitle =
        document.getElementById("employeeModalTitle");

    const editEmployeeId =
        document.getElementById("editEmployeeId");

    const nameField = document.getElementById("employeeName");

    const emailField = document.getElementById("employeeEmail");

    const phoneField = document.getElementById("employeePhone");

    const departmentField =
        document.getElementById("employeeDepartment");

    const salaryField = document.getElementById("employeeSalary");

    const statusField = document.getElementById("employeeStatus");

    const emptyEmployeeMessage =
        document.getElementById("emptyEmployeeMessage");


    // Update Statistics

    function updateEmployeeStatistics() {

        document.getElementById("employeeTotal").textContent =
            employees.length;

        document.getElementById("employeeActive").textContent =
            employees.filter(e => e.status === "Active").length;

        document.getElementById("employeeInactive").textContent =
            employees.filter(e => e.status === "Inactive").length;

        const departments = new Set(
            employees.map(e => e.department)
        );

        document.getElementById("departmentTotal").textContent =
            departments.size;
    }


    // Display Employee Records

    function displayEmployees() {

        employeeTable.replaceChildren();

        const searchValue =
            employeeSearch.value.toLowerCase().trim();

        const selectedDepartment =
            departmentFilter.value;

        const selectedStatus =
            employeeStatusFilter.value.toLowerCase();


        const filteredEmployees = employees.filter(employee => {

            const employeeText = (
                employee.id + " " +
                employee.name + " " +
                employee.email + " " +
                employee.phone + " " +
                employee.department
            ).toLowerCase();

            const matchesSearch =
                employeeText.includes(searchValue);

            const matchesDepartment =
                selectedDepartment === "all" ||
                employee.department === selectedDepartment;

            const matchesStatus =
                selectedStatus === "all" ||
                employee.status.toLowerCase() === selectedStatus;

            return matchesSearch &&
                   matchesDepartment &&
                   matchesStatus;
        });


        filteredEmployees.forEach(employee => {

            const row = document.createElement("tr");


            // Employee Information

            [
                employee.id,
                employee.name,
                employee.email,
                employee.phone,
                employee.department,
                "₹" + Number(employee.salary).toLocaleString("en-IN")
            ].forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);
            });


            // Status Badge

            const statusCell = document.createElement("td");

            const badge = document.createElement("span");

            badge.className =
                employee.status === "Active"
                ? "badge bg-success"
                : "badge bg-secondary";

            badge.textContent = employee.status;

            statusCell.appendChild(badge);

            row.appendChild(statusCell);


            // Action Buttons

            const actionCell = document.createElement("td");


            const viewButton = document.createElement("button");

            viewButton.className =
                "btn btn-sm btn-outline-info me-1 mb-1";

            viewButton.textContent = "View";

            viewButton.dataset.action = "view";

            viewButton.dataset.id = employee.id;


            const editButton = document.createElement("button");

            editButton.className =
                "btn btn-sm btn-outline-primary me-1 mb-1";

            editButton.textContent = "Edit";

            editButton.dataset.action = "edit";

            editButton.dataset.id = employee.id;


            const deleteButton = document.createElement("button");

            deleteButton.className =
                "btn btn-sm btn-outline-danger mb-1";

            deleteButton.textContent = "Delete";

            deleteButton.dataset.action = "delete";

            deleteButton.dataset.id = employee.id;


            actionCell.append(
                viewButton,
                editButton,
                deleteButton
            );

            row.appendChild(actionCell);

            employeeTable.appendChild(row);

        });


        emptyEmployeeMessage.classList.toggle(
            "d-none",
            filteredEmployees.length !== 0
        );

        updateEmployeeStatistics();
    }


    // Reset Employee Form

    function resetEmployeeForm() {

        employeeForm.reset();

        editEmployeeId.value = "";

        employeeModalTitle.textContent = "Add New Employee";

        document.getElementById("saveEmployeeButton").textContent =
            "Save Employee";
    }


    // Add Employee Button

    document.getElementById("addEmployeeButton")
        .addEventListener("click", function() {

            resetEmployeeForm();

        });


    // Add or Update Employee

    employeeForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = nameField.value.trim();

        const email = emailField.value.trim();

        const phone = phoneField.value.trim();

        const department = departmentField.value;

        const salary = Number(salaryField.value);

        const status = statusField.value;


        if (
            !name ||
            !email ||
            !phone ||
            !department ||
            !Number.isFinite(salary) ||
            salary <= 0
        ) {

            alert("Please enter valid employee details!");

            return;
        }


        const editingId = Number(editEmployeeId.value);


        // Edit Existing Employee

        if (editingId) {

            const employee =
                employees.find(e => e.id === editingId);

            if (employee) {

                employee.name = name;

                employee.email = email;

                employee.phone = phone;

                employee.department = department;

                employee.salary = salary;

                employee.status = status;

                alert("Employee Updated Successfully!");

            }

        }


        // Add New Employee

        else {

            const newEmployee = {

                id: nextEmployeeId++,

                name: name,

                email: email,

                phone: phone,

                department: department,

                salary: salary,

                status: status

            };

            employees.push(newEmployee);

            alert("Employee Added Successfully!");

        }


        resetEmployeeForm();

        displayEmployees();

        employeeModal.hide();

    });


    // View, Edit and Delete

    employeeTable.addEventListener("click", function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        const action = button.dataset.action;

        const employeeId = Number(button.dataset.id);

        const employee =
            employees.find(e => e.id === employeeId);

        if (!employee) return;


        // View Employee

        if (action === "view") {

            alert(
                "EMPLOYEE DETAILS\n\n" +
                "Employee ID: " + employee.id + "\n" +
                "Name: " + employee.name + "\n" +
                "Email: " + employee.email + "\n" +
                "Phone: " + employee.phone + "\n" +
                "Department: " + employee.department + "\n" +
                "Monthly Salary: ₹" + employee.salary + "\n" +
                "Status: " + employee.status
            );

        }


        // Edit Employee

        if (action === "edit") {

            editEmployeeId.value = employee.id;

            nameField.value = employee.name;

            emailField.value = employee.email;

            phoneField.value = employee.phone;

            departmentField.value = employee.department;

            salaryField.value = employee.salary;

            statusField.value = employee.status;

            employeeModalTitle.textContent = "Edit Employee";

            document.getElementById("saveEmployeeButton").textContent =
                "Update Employee";

            employeeModal.show();

        }


        // Delete Employee

        if (action === "delete") {

            const confirmDelete = confirm(
                "Are you sure you want to delete " +
                employee.name + "?"
            );

            if (confirmDelete) {

                employees = employees.filter(
                    e => e.id !== employeeId
                );

                displayEmployees();

                alert("Employee Deleted Successfully!");

            }

        }

    });


    // Search Employee

    employeeSearch.addEventListener(
        "input",
        displayEmployees
    );


    // Department Filter

    departmentFilter.addEventListener(
        "change",
        displayEmployees
    );


    // Status Filter

    employeeStatusFilter.addEventListener(
        "change",
        displayEmployees
    );


    // Current Year

    document.getElementById("employeeYear").textContent =
        new Date().getFullYear();


    // Initial Display

    displayEmployees();

    console.log("Employee Management Loaded Successfully!");

}
// ==========================================
// DATATECH CONTACT MANAGEMENT JAVASCRIPT
// ==========================================

const contactTable = document.getElementById("contactTable");

if (contactTable) {

    // Sample Contact Messages

    let contactMessages = [

        {
            id: 301,
            name: "Rahul Kumar",
            email: "rahul@gmail.com",
            phone: "9876543210",
            subject: "General Inquiry",
            message: "I want to know more about DataTech."
        },

        {
            id: 302,
            name: "Amit Sharma",
            email: "amit@gmail.com",
            phone: "9876543211",
            subject: "Technical Support",
            message: "I need technical support."
        },

        {
            id: 303,
            name: "Priya Singh",
            email: "priya@gmail.com",
            phone: "9876543212",
            subject: "Student Support",
            message: "I have a student management query."
        }

    ];

    let nextMessageId = 304;


    // HTML Elements

    const contactForm = document.getElementById("contactForm");

    const messageSearch = document.getElementById("messageSearch");

    const emptyMessage =
        document.getElementById("emptyContactMessage");

    const successMessage =
        document.getElementById("contactSuccess");


    // Display Contact Messages

    function displayContactMessages() {

        contactTable.replaceChildren();

        const searchValue =
            messageSearch.value.toLowerCase().trim();


        const filteredMessages = contactMessages.filter(message => {

            const messageText = (

                message.id + " " +
                message.name + " " +
                message.email + " " +
                message.phone + " " +
                message.subject + " " +
                message.message

            ).toLowerCase();

            return messageText.includes(searchValue);

        });


        filteredMessages.forEach(message => {

            const row = document.createElement("tr");


            // Message Information

            [
                message.id,
                message.name,
                message.email,
                message.phone,
                message.subject,
                message.message
            ].forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });


            // Delete Button

            const actionCell = document.createElement("td");

            const deleteButton =
                document.createElement("button");

            deleteButton.className =
                "btn btn-sm btn-outline-danger";

            deleteButton.textContent = "Delete";

            deleteButton.dataset.id = message.id;

            deleteButton.dataset.action = "delete";

            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);

            contactTable.appendChild(row);

        });


        // Empty Message

        emptyMessage.classList.toggle(
            "d-none",
            filteredMessages.length !== 0
        );

    }


    // Submit Contact Form

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();


        // Get Form Values

        const name =
            document.getElementById("contactName").value.trim();

        const email =
            document.getElementById("contactEmail").value.trim();

        const phone =
            document.getElementById("contactPhone").value.trim();

        const subject =
            document.getElementById("contactSubject").value;

        const message =
            document.getElementById("contactMessage").value.trim();


        // Validate Form

        if (!name || !email || !phone || !subject || !message) {

            alert("Please fill all fields!");

            return;

        }


        // Create New Message

        const newMessage = {

            id: nextMessageId++,

            name: name,

            email: email,

            phone: phone,

            subject: subject,

            message: message

        };


        // Add Message

        contactMessages.unshift(newMessage);


        // Reset Form

        contactForm.reset();


        // Show Success Message

        successMessage.classList.remove("d-none");

        successMessage.textContent =
            "Your message has been submitted successfully!";


        // Update Table

        messageSearch.value = "";

        displayContactMessages();


        // Hide Success Message After 3 Seconds

        setTimeout(function() {

            successMessage.classList.add("d-none");

        }, 3000);

    });


    // Search Messages

    messageSearch.addEventListener(
        "input",
        displayContactMessages
    );


    // Delete Messages

    contactTable.addEventListener("click", function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        if (button.dataset.action === "delete") {

            const messageId = Number(button.dataset.id);

            const confirmDelete = confirm(
                "Are you sure you want to delete this message?"
            );


            if (confirmDelete) {

                contactMessages = contactMessages.filter(
                    message => message.id !== messageId
                );

                displayContactMessages();

                alert("Message Deleted Successfully!");

            }

        }

    });


    // Current Year

    const footerYear = document.querySelector(
        ".contact-page footer p"
    );

    if (footerYear) {

        footerYear.textContent =
            "Copyright © " +
            new Date().getFullYear() +
            " DataTech Management System.";

    }


    // Initial Display

    displayContactMessages();

    console.log("Contact Management Loaded Successfully!");

}