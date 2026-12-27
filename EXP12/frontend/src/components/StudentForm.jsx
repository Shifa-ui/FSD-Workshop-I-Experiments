import { useState } from 'react';

const initialForm = {
  rollNo: '',
  name: '',
  age: '',
  branch: '',
};

function StudentForm({ onAddStudent }) {
  const [formData, setFormData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);

    const success = await onAddStudent({
      rollNo: formData.rollNo.trim(),
      name: formData.name.trim(),
      age: Number(formData.age),
      branch: formData.branch.trim(),
    });

    if (success) {
      setFormData(initialForm);
    }
    setSubmitting(false);
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="rollNo"
        placeholder="Roll No (e.g. CSE301)"
        value={formData.rollNo}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="age"
        placeholder="Age"
        min="1"
        max="120"
        value={formData.age}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="branch"
        placeholder="Branch (e.g. CSE)"
        value={formData.branch}
        onChange={handleChange}
        required
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Student'}
      </button>
    </form>
  );
}

export default StudentForm;
