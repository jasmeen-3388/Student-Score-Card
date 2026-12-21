class Student {
    constructor(name, roll, english, math, science) {
        this.name = name;
        this.roll = roll;
        this.english = english;
        this.math = math;
        this.science = science;
    }
    total(){
        return this.english + this.math+ this.science;
    }
    percentage(){
        return this.total()/3;
    }
    result(){
        if(this.english < 33 || this.math < 33 || this.science < 33){
            return "Fail";
    }
    return "Pass";
}
   grade() {
        let p = this.percentage();

        if (this.result() == "Fail") return "F";
        if (p >= 90) return "A+";
        if (p >= 80) return "A";
        if (p >= 70) return "B";
        if (p >= 60) return "C";
        if (p >= 50) return "D";

        return "E";
    }

}

let students = JSON.parse(localStorage.getItem("students")) || [];

students = students.map(s =>
    new Student(s.name, s.roll, s.english, s.math, s.science)
);

let editIndex = -1;

let form = document.getElementById("form");

form.onsubmit = function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let english = Number(document.getElementById("english").value);
    let math = Number(document.getElementById("math").value);
    let science = Number(document.getElementById("science").value);

    if (!name || !roll) {
        alert("Enter valid student details");
        return;
    }

      // Check duplicate roll number
    if (students.some((s, i) => s.roll == roll && i != editIndex)) {
        alert("Roll number already exists");
        return;
    }

    let s = new Student(name, roll, english, math, science);

    if (editIndex == -1) {
        students.push(s);
    } else {
        students[editIndex] = s;
    }
editIndex = -1;
    document.getElementById("btn").innerText = "Add Student";
    form.reset();

    display();
};
function display() {

    // Sort by total marks
    students.sort((a, b) => b.total() - a.total());

    let data = document.getElementById("data");
    data.innerHTML = "";

    students.forEach((s, i) => {
        let row = data.insertRow();

        row.className = s.result() == "Pass" ? "pass" : "fail";

        let values = [
            i + 1,
            s.roll,
            s.name,
            s.english,
            s.math,
            s.science,
            s.total(),
            s.percentage().toFixed(2) + "%",
            s.grade(),
            s.result()
        ];

        values.forEach(value => {
            row.insertCell().textContent = value;
        });

        let action = row.insertCell();
        action.className = "action";

        action.innerHTML = `
            <button onclick="editStudent(${i})">Edit</button>
            <button onclick="deleteStudent(${i})">Delete</button>
        `;
    });

    // Total Students
    document.getElementById("count").innerText = students.length;

    // Class Average
    let sum = students.reduce((total, s) => total + s.percentage(), 0);

    let avg = students.length ? sum / students.length : 0;

    document.getElementById("average").innerText = avg.toFixed(2);

    // Topper
    document.getElementById("topper").innerText =
        students.length ? students[0].name : "None";

    // Save Records
    localStorage.setItem("students", JSON.stringify(students));
}

// Edit Student
function editStudent(i) {
    let s = students[i];

    document.getElementById("name").value = s.name;
    document.getElementById("roll").value = s.roll;
    document.getElementById("english").value = s.english;
    document.getElementById("math").value = s.math;
    document.getElementById("science").value = s.science;

    editIndex = i;

    document.getElementById("btn").innerText = "Update Student";
}

// Delete Student
function deleteStudent(i) {
    if (confirm("Delete this student?")) {
        students.splice(i, 1);

        editIndex = -1;
        form.reset();

        document.getElementById("btn").innerText = "Add Student";

        display();
    }
}

display();
