let mockStudentDb = [
    {
    id: Date.now(),
    firstName: "Aragorn", lastName: "Son of Arathorn", email: 'aragorn@lotr.com'
}, {
    id: Date.now() + 1,
    firstName: "Frodo", lastName: "Baggins", email: 'frodo@lotr.com'
}
]

function getStudentsAPI (){
    return mockStudentDb;
}

function addStudentsAPI (newStudentData){
    let savedStudent = new Object();
    savedStudent.id = Date.now();
    savedStudent.firstName = newStudentData.firstName;
    savedStudent.lastName = newStudentData.lastName;
    savedStudent.email = newStudentData.email;
    mockStudentDb.push(savedStudent);
    return savedStudent;
}

export { getStudentsAPI, addStudentsAPI }

// console.log("Initial DB State: ", mockStudentDb);

// console.log("\nReturned Saved Object: ", addStudentsAPI({ firstName: "Gandalf", 
//     lastName: "The White", email: 'youshallnotpass!@lotr.com' }));

// console.log("\nUpdated DB State: ", mockStudentDb);