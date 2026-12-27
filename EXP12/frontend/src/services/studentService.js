// Service module to communicate with the Express backend API using fetch()
// Note: VITE_ variables are embedded in client builds — never put secrets in them.

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/+$/, '');
const STUDENTS_URL = `${API_BASE_URL}/api/students`;

export async function getStudents() {
  const response = await fetch(STUDENTS_URL);
  if (!response.ok) {
    throw new Error('Failed to load students');
  }
  return response.json();
}

export async function addStudent(studentData) {
  const response = await fetch(STUDENTS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(studentData),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Failed to add student');
  }
  return data;
}

export async function deleteStudent(id) {
  const response = await fetch(`${STUDENTS_URL}/${id}`, {
    method: 'DELETE',
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Failed to delete student');
  }
  return data;
}
