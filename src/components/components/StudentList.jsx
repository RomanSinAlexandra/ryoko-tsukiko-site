import { useState } from 'react';
import AddStudentForm from './AddStudentForm.jsx';

const StudentList = () => {
  const [students, setStudents] = useState([]);

  const handleAddStudent = (student) => {
    setStudents((prev) => [...prev, student]);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Список студентів</h2>

      <AddStudentForm onAddStudent={handleAddStudent} />

      <ul style={{ marginTop: '20px', listStyle: 'none', padding: 0 }}>
        {students.length === 0 && <p>Список порожній</p>}
        {students.map((student) => (
          <li
            key={student.id}
            style={{
              background: '#f5f5f5',
              padding: '10px',
              borderRadius: '6px',
              marginBottom: '8px',
              color: 'black'
            }}
          >
            <strong>{student.name}</strong> — {student.score} балів
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;