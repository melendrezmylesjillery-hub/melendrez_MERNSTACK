import Students from '../data/students.json';
import StudentCard from './StudentCard';

export default function Student() {
  return(
    <div>
        {Students.map((student) => (
              <StudentCard 
                key={student.id} 
                id={student.id}
                name={student.name}
                studentno={student.studentno}
                section={student.section}
                course={student.course}
                year={student.year}
                email={student.email}
                contactno={student.contactno}
              />
          ))}
    </div>
  );
};