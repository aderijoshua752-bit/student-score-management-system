let students = [
    {name: "Ade", score: 87, department:"Computer Science"},
    {name: "Joe", score: 44, department:"Software Engineering"},
    {name: "Amaka", score: 62, department:"Physics"},
    {name: "Fola", score: 38, department:"Statistics"},
    {name: "Favour", score: 50, department:"Computer Science"}
]
function getStatus(score) {
    if (score >= 50) return "Passed"
    else return "Failed"
}

function calculateAverage(list) {
    let total = 0
    for (let i = 0; i < list.length; i++) total += list[i].score
    return total / list.length
}

function displayStudent(student) {
    console.log("Name: " + student.name + " | Score: " + student.score +
         " | Department: " + student.department + " | Status: " + getStatus(student.score))
}

students.push({ name: "Grace", score: 72, department: "Law"})

for (let i = 0; i < students.length; i++) displayStudent(students[i])

let passedStudents = students.filter(s => s.score >= 50)    
let failedStudents = students.filter(s => s.score < 50)
let studentNames = students.map(s => s.name)

console.log("\n=== Students Who Passed ===")
for (let i = 0; i < passedStudents.length; i++) {
    console.log(passedStudents[i].name + " - " + passedStudents[i].score)
}

console.log("\n=== Students Who Failed ===")
for (let i = 0; i < failedStudents.length; i++) {
    console.log(failedStudents[i].name + " - " + failedStudents[i].score)
}

console.log("\n=== Class Average ===")
console.log(calculateAverage(students).toFixed(2))

console.log("\n=== Student Names ===")
console.log(studentNames)