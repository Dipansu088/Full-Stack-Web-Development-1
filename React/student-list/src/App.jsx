
import React from 'react';

// Student component
function Student(props) {
    return (
        <div>
            <h3>Name: {props.name}</h3>
            <p>Roll: {props.roll}</p>
            <p>Department: {props.dept}</p>
        </div>
    );
}

// StudentList component
function StudentList() {

    return (
        <div>
            <h2>Student List</h2>

            <Student name="Rahul" roll="101" dept="MCA" />
            <Student name="Amit" roll="102" dept="CSE" />
            <Student name="Priya" roll="103" dept="IT" />

        </div>
    );
}

export default StudentList;
