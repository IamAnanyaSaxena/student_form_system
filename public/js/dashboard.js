const studentId = localStorage.getItem("studentId");

async function loadCourses(){

const res = await fetch("/api/courses");

const courses = await res.json();

const table = document.getElementById("courseTable");

courses.forEach(course => {

const row = document.createElement("tr");

row.innerHTML = `
<td>${course.courseName}</td>
<td>${course.instructor}</td>
<td>${course.credits}</td>
<td><button class="enroll-btn" onclick="enroll('${course._id}')">Enroll</button></td>
`;

table.appendChild(row);

});

}

async function enroll(courseId){

const res = await fetch("/api/enrollments",{

method:"POST",

headers:{ "Content-Type":"application/json" },

body:JSON.stringify({
studentId,
courseId
})

});

const data = await res.json();

alert(data.message);

}

loadCourses();