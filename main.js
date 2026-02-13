let students = [
    {name: "Ahmed", marks: 90},
    {name: "Sara", marks: 45},
    {name: "Omar", marks: 78},
    {name: "Nour", marks: 39},
    {name: "Ali", marks: 60}
];

function getGrade(marks) {
    switch(true) {
        case marks >= 90:
            grade = 'A';
            break;
        case marks >= 80:
            grade = 'B';
            break;
        case marks >= 70:
            grade = 'C';
            break;
        case marks >= 60:
            grade = 'D';
            break;
        case marks < 60:
            grade = 'F';
            break;
        default:
            grade = 'Unknown';
    }

    return grade;
}

function calculateAverage(students) {
    let sum = 0;
    for(let i = 0 ; i < students.length ; i++) {
        sum += students[i].marks;
    }

    return sum / students.length;
}

for(let i = 0 ; i < students.length; i++) {
    console.log(`${students[i].name} - ${students[i].marks} - ${getGrade(students[i].marks)} - ${students[i].marks >= 50 ? "Passed" : "Failed"}`);
}

console.log(`Overall average Marks of all students: ${calculateAverage(students)}`);