import {getStudentsAPI, addStudentsAPI} from './api.js';

let localStudent = [];

const studentForm = document.querySelector('#studentForm');
const studentTableBody = document.querySelector('#studentTableBody');

const renderTable = (dataArray) => {
    studentTableBody.innerHTML = '';

    if (!dataArray || dataArray.length === 0) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 4;
        td.textContent = 'No student records found.';
        td.style.textAlign = 'center';
        tr.appendChild(td);
        studentTableBody.appendChild(tr);
        return;
    }

    dataArray.forEach((student, index) => {
        const tr = document.createElement('tr');

        const numTd = document.createElement('td');
        numTd.textContent = index + 1;

        const firstTd = document.createElement('td');
        firstTd.textContent = student.firstName || '';

        const lastTd = document.createElement('td');
        lastTd.textContent = student.lastName || '';

        const emailTd = document.createElement('td');
        emailTd.textContent = student.email || '';

        tr.appendChild(numTd);
        tr.appendChild(firstTd);
        tr.appendChild(lastTd);
        tr.appendChild(emailTd);

        studentTableBody.appendChild(tr);
    })
}

const isValidEmail = (email) => {
    const trimmed = email.trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
};

const renderInitialTable = () => {
    localStudent = getStudentsAPI();
    renderTable(localStudent);
};

studentForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const studentData = {
        firstName: document.querySelector('#firstName').value.trim().charAt(0).toUpperCase() + document.querySelector('#firstName').value.trim().slice(1),
        lastName: document.querySelector('#lastName').value.trim().charAt(0).toUpperCase() + document.querySelector('#lastName').value.trim().slice(1),
        email: document.querySelector('#email').value.trim()
    };

    const missingFields = [];
    if (!studentData.firstName) missingFields.push('First Name');
    if (!studentData.lastName) missingFields.push('Last Name');
    if (!studentData.email) missingFields.push('Email');

    if (missingFields.length > 0) {
        alert("Please fill out all input fields!");
        studentForm.reset();
        return;
    }

    if (!isValidEmail(studentData.email)) {
        alert("Please enter a valid email address with an @ and domain, e.g. myprecious@lotr.com.");
        studentForm.reset();
        return;
    }

    addStudentsAPI(studentData);
    renderInitialTable();
    studentForm.reset();
});

const initApp = () => {
    renderInitialTable();
}

initApp();