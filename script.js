
const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");
const registerNumber = document.getElementById("registerNumber");
const studentEmail = document.getElementById("studentEmail");
const department = document.getElementById("department");
const studentYear = document.getElementById("studentYear");

const studentTable = document.getElementById("studentTable");
const totalStudents = document.getElementById("totalStudents");

const searchInput = document.getElementById("searchInput");
const filterDepartment = document.getElementById("filterDepartment");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");
const emptyMessage = document.getElementById("emptyMessage");

let students = JSON.parse(
    localStorage.getItem("students")
) || [];

let editingId = null;

// Save student data
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Display students
function displayStudents() {

    studentTable.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();
    const selectedDepartment = filterDepartment.value;

    const filteredStudents = students.filter(student => {

        const matchesSearch =
            student.name.toLowerCase().includes(searchText) ||
            student.register.toLowerCase().includes(searchText) ||
            student.email.toLowerCase().includes(searchText);

        const matchesDepartment =
            selectedDepartment === "" ||
            student.department === selectedDepartment;

        return matchesSearch && matchesDepartment;
    });

    totalStudents.textContent = students.length;

    emptyMessage.hidden = filteredStudents.length !== 0;

    filteredStudents.forEach(student => {

        const row = document.createElement("tr");

        const values = [
            student.name,
            student.register,
            student.email,
            student.department,
            student.year
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => {
            editStudent(student.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        studentTable.appendChild(row);
    });
}

// Add or update student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        id: editingId || (
            window.crypto.randomUUID
                ? window.crypto.randomUUID()
                : String(Date.now())
        ),
        name: studentName.value.trim(),
        register: registerNumber.value.trim(),
        email: studentEmail.value.trim(),
        department: department.value,
        year: studentYear.value
    };

    const duplicate = students.some(existing =>
        existing.register.toLowerCase() ===
        student.register.toLowerCase() &&
        existing.id !== editingId
    );

    if (duplicate) {
        alert("This register number already exists!");
        return;
    }

    if (editingId) {

        students = students.map(existing =>
            existing.id === editingId ? student : existing
        );

        alert("Student updated successfully!");

    } else {

        students.push(student);

        alert("Student added successfully!");
    }

    saveStudents();
    resetForm();
    displayStudents();
});

// Edit student
function editStudent(id) {

    const student = students.find(student => student.id === id);

    if (!student) return;

    studentName.value = student.name;
    registerNumber.value = student.register;
    studentEmail.value = student.email;
    department.value = student.department;
    studentYear.value = student.year;

    editingId = id;

    formTitle.textContent = "Edit Student Details";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Delete student
function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    students = students.filter(student => student.id !== id);

    saveStudents();
    displayStudents();

    if (editingId === id) {
        resetForm();
    }
}

// Reset form
function resetForm() {

    studentForm.reset();

    editingId = null;

    formTitle.textContent = "Add New Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

// Cancel editing
cancelBtn.addEventListener("click", resetForm);

// Search students
searchInput.addEventListener("input", displayStudents);

// Filter department
filterDepartment.addEventListener("change", displayStudents);

// Initial display
displayStudents();
