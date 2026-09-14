import { Link } from 'react-router-dom';

export default function StudentCard({id, name, studentno, section, course, year, email, contactno}) { 
    return(
    <div>
        <p>{name}</p>
        <p>Student Number: {studentno}</p>
        <p>Section: {section}</p>
        <p>Course: {course}</p>
        <p>Year: {year}</p>
        <p>Email: {email}</p>
        <p>Contact Number: {contactno}</p>

        <Link to={`/student/${id}`}> View Details</Link>
    </div>
    );
}