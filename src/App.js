import { useState } from "react";

// StudentCard Component
function StudentCard({ name, course, onDelete }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{course}</p>
      <button onClick={onDelete} className="delete-btn">
        Delete
      </button>
    </div>
  );
}

// Main App Component
function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const addStudent = () => {
    if (name && course) {
      setStudents([...students, { name, course }]);
      setName("");
      setCourse("");
    }
  };

  const deleteStudent = (index) => {
    const newStudents = students.filter((_, i) => i !== index);
    setStudents(newStudents);
  };

  return (
    <div className="container">
      <h1>Hello, React! Student Directory</h1>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />
      <button onClick={addStudent}>Add Student</button>

      <div className="card-container">
        {students.map((student, index) => (
          <StudentCard
            key={index}
            name={student.name}
            course={student.course}
            onDelete={() => deleteStudent(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
