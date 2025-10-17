import React, { useState } from "react";
import "./StudentForm.css";

function StudentForm() {
  const [form, setForm] = useState({ name: "", age: "", studentClass: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitted:\nName: ${form.name}\nAge: ${form.age}\nClass: ${form.studentClass}`);
  };

  return (
    <div className="form-container">
      <h2>Student Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} required />

        <label>Age:</label>
        <input type="number" name="age" value={form.age} onChange={handleChange} required />

        <label>Class:</label>
        <input type="text" name="studentClass" value={form.studentClass} onChange={handleChange} required />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default StudentForm;