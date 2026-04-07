let courses = [{
    id: 0,
    course: "",
    section: "",
    title: "",
    instructor: "",
    room: "",
    description: "",
    color: ""
},
{
    id: 1,
    course: "Lunch",
    section: "",
    title: "",
    instructor: "",
    room: "",
    description: "",
    color: "pink"
},

{
    id: 2,
    course: "OSYS1000",
    section: "",
    title: "Operating Systems - Linux",
    instructor: "David Kritiansen",
    room: "COGS-114",
    description: "Linux",
    color: "lightblue",
    timeslots: [[1, 1], [1, 2], [4, 3], [4, 5]] //[day,hour]
},
{
    id: 3,
    course: "PROG2007",
    section: "",
    title: "Programming in C",
    instructor: "Kalpana Samaraweera",
    room: "COGS-114",
    description: "C",
    color: "red",
    timeslots: [[1, 3], [1, 4], [2, 1], [2, 2]] //[day,hour]
},
{
    id: 4,
    course: "PROG1400",
    section: "",
    title: "Introduction to Object Oriented Programming",
    instructor: "David Kritiansen",
    room: "COGS-114",
    description: "Java",
    color: "yellow",
    timeslots: [[2, 6], [2, 7], [3, 3], [3, 5], ] //[day,hour]
},
{
    id: 5,
    course: "PROG2700",
    section: "",
    title: "Client Side Programming",
    instructor: "Gary Newman",
    room: "COG-114",
    description: "JavaScript",
    color: "orange",
    timeslots: [[2, 3], [2, 5], [3, 1], [3, 2], [4, 1], [4, 2]] //[day,hour]
},
{
    id: 6,
    course: "SAAD1001",
    section: "",
    title: "Introduction to Systems Analysis and Design",
    instructor: "Alfred Parks",
    room: "COGS-114",
    description: "Systems",
    color: "purple",
    timeslots: [[1, 6], [1, 7], [3, 6], [3, 7]] //[day,hour]
},
{
	id: 7,
	course: "ICOM2701",
	section: "",
	title: "Professional Practice for IT 1",
	instructor: "Scott Henderson",
	room: "COGS-114",
	description: "Proffesional",
	color: "lightgray"	
},
{
	id: 8,
    course: "PROG 2200",
    section: "",
    title: "Advanced OOP",
    instructor: "John Madden",
    room: "",
    description: "Advanced object-oriented programming (OOP) builds on the student’s understanding of object-oriented concepts in a project-based learning environment. The course includes application of object-oriented design principles and the software design patterns upholding these principles. This course includes development of network-aware applications and uses approaches such as multi-threading and distributed application models.",
    color: "blue"
},
 {
	 id: 9,
	 course: "INET 2005",
	 section: "",
	 title: "Web Application Programming I",
	 instructor: "Phil Spector",
	 room: "",
	 description: "This course focuses on the planning, design and development of dynamic (data-aware) web pages using server-side scripting and database connectivity.",
     color: "#green"
 }
]

let timeslotLut = {
    "1-1": 2,
    "1-2": 2,
    "1-3": 3,
    "1-4": 1,
    "1-5": 3,
    "1-6": 6,
    "1-7": 6,
    "1-8": 0,
    "1-9": 0,

    "2-1": 3,
    "2-2": 3,
    "2-3": 5,
    "2-4": 1,
    "2-5": 5,
    "2-6": 4,
    "2-7": 4,
    "2-8": 0,
    "2-9": 0,

    "3-1": 5,
    "3-2": 5,
    "3-3": 4,
    "3-4": 1,
    "3-5": 4,
    "3-6": 6,
    "3-7": 6,
    "3-8": 0,
    "3-9": 0,

    "4-1": 5,
    "4-2": 5,
    "4-3": 2,
    "4-4": 1,
    "4-5": 2,
    "4-6": 7,
    "4-7": 7,
    "4-8": 0,
    "4-9": 0,

    "5-1": 0,
    "5-2": 0,
    "5-3": 0,
    "5-4": 1,
    "5-5": 0,
    "5-6": 0,
    "5-7": 0,
    "5-8": 0,
    "5-9": 0
}

let currentCourseId = 0;
let currentCourse = {};
let currentCell = [0, 0];

/**********************************************
*              Dom Elements
**********************************************/
const sched = document.getElementById("sched");
const tds = document.querySelectorAll('#sched td');

console.log(sched);
console.log(tds);

let populateCell = function populateCell(td) {
    let colId = td.cellIndex;
    let rowId = td.parentNode.rowIndex;
    let courseId = timeslotLut[colId + "-" + rowId];
    
    let course = courses.find(c => c.id === courseId);
    td.style.backgroundColor = course.color;
    // td.innerHTML = '<p class="course-name">' + course.course + '</p><p class="instructor">' + course.instructor + '</p><p class="room">' + course.room + '</p>';

    while (td.firstChild) {
        td.removeChild(td.firstChild);
    }

    // Course Name
    let newP = document.createElement("p");
    newP.className = "course-name";
    newP.textContent = course.course;
    td.appendChild(newP);

    // Instructor
    let newInstructor = document.createElement("p");
    newInstructor.className = "instructor";
    newInstructor.textContent = course.instructor;
    td.appendChild(newInstructor);

    // Instructor
    let newRoom = document.createElement("p");
    newRoom.className = "room";
    newRoom.textContent = course.room;
    td.appendChild(newRoom); 
    
    let originalColor = course.color;
    addHoverEffect(td, originalColor);

}

let addHoverEffect = function(td, originalColor) {
    td.addEventListener("mouseover", function () {
        td.style.boxShadow = "inset 0 0 10px #000"; // Optional shadow
        td.style.backgroundColor = "lightgreen";
    });

    td.addEventListener("mouseout", function () {
        td.style.backgroundColor = originalColor;
        td.style.boxShadow = "none";
    });
}

let populateTable = function() {
    tds.forEach(populateCell);
}

let fontSize = 1;
sched.addEventListener("wheel", function (event) {
    event.preventDefault();
    fontSize += event.deltaY < 0 ? 0.05 : -0.05;
    fontSize = Math.max(0.5, Math.min(fontSize, 2)); // Clamp value
    sched.style.fontSize = fontSize + "rem";
});


window.addEventListener("load", function () {
    populateTable();
    console.log("Table Populated");
});

tds.forEach(td => {
    td.addEventListener("click", function () {
        let colId = td.cellIndex;
        let rowId = td.parentNode.rowIndex;
        let courseId = timeslotLut[colId + "-" + rowId];
        let course = courses.find(c => c.id === courseId);
        if (course && course.course) {
            alert(
                `Course: ${course.course}\nInstructor: ${course.instructor}\nRoom: ${course.room}\nDescription: ${course.description}`
            );
        }
    });
});

tds.forEach(td => {
    if (td.textContent.trim().toLowerCase() === "suprise!") {
        td.addEventListener("click", () => {
            alert("🎉 You found the Easter Egg! 🎉\nTime for a break 😎");
        });
    }
});


document.addEventListener("keydown", function (event) {
    if (event.altKey && event.key === "w") {
        toggleWeekends();
    }
});

function toggleWeekends() {
    const sched = document.getElementById("sched");
    for (let row of sched.rows) {
        if (row.cells.length >= 6) {
            let friday = row.cells[5];
            if (friday.style.display === "none") {
                friday.style.display = "";
            } else {
                friday.style.display = "none";
            }
        }
    }
}

document.getElementById("toggleWeekendBtn").addEventListener("click", toggleWeekends);


// for (let i = 0; i < tds.length; i++) {
//     populateCell(tds[i]);
// }

/* 
<td class="PROG1700">
    <p class="course-name">Office Time</p>
    <p class="instructor">David Kristiansen</p>
    <p class="room">Room 114b</p>
</td> 
*/