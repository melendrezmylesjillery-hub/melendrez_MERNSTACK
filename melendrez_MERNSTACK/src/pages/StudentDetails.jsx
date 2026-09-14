import {useParams, Link} from 'react-router-dom';
import Students from '../data/students.json';

export default function StudentDetails() {
    const {id} = useParams();
    const student = Students.find((s) => s.id === parseInt(id));

    if (!student) {
    return (
      <div>
        <p>Student not found.</p>
        <Link to="/student">Back to Students</Link>
      </div>
    );
  }

    return(

        <div>
            <h1>{student.name}</h1>
            <p>Student Number: {student.studentno}</p>
            <p>Section: {student.section}</p>
            <p>Course: {student.course}</p>
            <p>Year: {student.year}</p>
            <p>Email: {student.email}</p>
            <p>Contact Number: {student.contactno}</p>
        </div>
    )
}