import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import StudentForm from "./components/StudentForm";

function App() {
  return (
    <Router>
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <h1>🏫 Student Portal</h1>
        <nav>
          <Link to="/studentform">Go to Student Form</Link>
        </nav>

        <Routes>
          <Route path="/studentform" element={<StudentForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
