import { useEffect, useState } from 'react';
import StudentForm from './components/StudentForm.jsx';
import StudentList from './components/StudentList.jsx';
import {
  getStudents,
  addStudent,
  deleteStudent,
} from './services/studentService.js';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function fetchStudents() {
    try {
      setError('');
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  async function handleAddStudent(studentData) {
    try {
      setError('');
      setMessage('');
      await addStudent(studentData);
      setMessage('Student added');
      await fetchStudents();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleDeleteStudent(id) {
    try {
      setError('');
      setMessage('');
      await deleteStudent(id);
      setMessage('Student deleted');
      await fetchStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Student Management System</h1>
        <p>FSD Workshop-I &bull; Experiment 12 (MERN Stack)</p>
      </header>

      <StudentForm onAddStudent={handleAddStudent} />

      {message && <p className="status success">{message}</p>}
      {error && <p className="status error">{error}</p>}

      <section>
        <h2>Students</h2>
        {loading ? (
          <p className="empty-state">Loading students...</p>
        ) : (
          <StudentList
            students={students}
            onDeleteStudent={handleDeleteStudent}
          />
        )}
      </section>
    </main>
  );
}

export default App;
