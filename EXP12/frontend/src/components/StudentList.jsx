function StudentList({ students, onDeleteStudent }) {
  if (students.length === 0) {
    return <p className="empty-state">No students found. Add a student above.</p>;
  }

  return (
    <ul className="student-list">
      {students.map((student) => (
        <li key={student._id} className="student-item">
          <span>
            <strong>{student.rollNo}</strong> &mdash; {student.name} &mdash;{' '}
            {student.age} &mdash; {student.branch}
          </span>
          <button
            type="button"
            className="delete-btn"
            onClick={() => onDeleteStudent(student._id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default StudentList;
